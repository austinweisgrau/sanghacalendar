import importlib

import pytest


@pytest.fixture
def store(tmp_path, monkeypatch):
    monkeypatch.setenv("DB_PATH", str(tmp_path / "t.db"))
    import data.store as s
    s = importlib.reload(s)
    s.init_db()
    return s


def _ev(id_, start, org="o1", title="Sit"):
    return {"id": id_, "org_id": org, "org_name": org, "title": title, "start_time": start}


def _ids(s):
    with s._conn() as c:
        return {r["id"] for r in c.execute("SELECT id FROM events")}


def test_dedup_prefers_tz_aware(store):
    store.upsert_dicts([
        _ev("a", "2026-12-20T18:00:00Z"),
        _ev("b", "2026-12-20T18:00:00"),
        _ev("c", "2026-12-27T18:00:00Z"),
    ])
    assert store.dedup_events() == 1
    assert _ids(store) == {"a", "c"}


def test_dedup_scoped_to_orgs(store):
    store.upsert_dicts([
        _ev("a", "2026-12-20T18:00:00Z", org="o1"),
        _ev("b", "2026-12-20T18:00:00", org="o1"),
        _ev("x", "2026-12-20T18:00:00Z", org="o2"),
        _ev("y", "2026-12-20T18:00:00", org="o2"),
    ])
    assert store.dedup_events(org_ids={"o1"}) == 1
    assert _ids(store) == {"a", "x", "y"}


def test_dedup_large_group_fast(store):
    from datetime import datetime, timedelta
    base = datetime(2026, 1, 1, 6, 0)
    evs = [_ev(f"e{i}", (base + timedelta(days=i)).strftime("%Y-%m-%dT%H:%M:%SZ"))
           for i in range(3000)]
    evs.append(_ev("dup", "2026-01-01T06:01:00"))
    store.upsert_dicts(evs)
    assert store.dedup_events() == 1
    assert "dup" not in _ids(store)
