import importlib

import pytest


@pytest.fixture
def store(tmp_path, monkeypatch):
    monkeypatch.setenv("DB_PATH", str(tmp_path / "t.db"))
    import data.store as s
    s = importlib.reload(s)
    s.init_db()
    return s


def _ids(s):
    with s._conn() as c:
        return {r["id"] for r in c.execute("SELECT id FROM events")}


def test_delete_manual_only_touches_seeded_events(store):
    store.upsert_dicts([
        {"id": "m1", "org_id": "o", "org_name": "o", "title": "Sit",
         "start_time": "2026-12-23T06:00:00", "source": "manual"},
        {"id": "f1", "org_id": "o", "org_name": "o", "title": "Sit",
         "start_time": "2026-12-23T06:00:00", "source": "ical"},
    ])
    assert store.delete_manual_events(["m1", "f1", "missing", 5]) == 1
    assert _ids(store) == {"f1"}
    assert store.delete_manual_events([]) == 0
