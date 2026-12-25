import importlib

import pytest


@pytest.fixture
def store(tmp_path, monkeypatch):
    monkeypatch.setenv("DB_PATH", str(tmp_path / "t.db"))
    import data.store as s
    s = importlib.reload(s)
    s.init_db()
    return s


@pytest.mark.parametrize("raw,clean", [
    ("Winter Meditation Retreat: <em>Contemplations on the Shambhala Path</em>",
     "Winter Meditation Retreat: Contemplations on the Shambhala Path"),
    ("Online: Bringing our Everyday Lives to Ani&nbsp;Pema’s Teachings",
     "Online: Bringing our Everyday Lives to Ani Pema’s Teachings"),
    ("In-Person Sunday Open&nbsp;House", "In-Person Sunday Open House"),
    ("Sit &amp; Discussion", "Sit & Discussion"),
    ("Sit & Discussion", "Sit & Discussion"),
    ("Q&A <3", "Q&A <3"),
    ("Morning Zazen", "Morning Zazen"),
    ("&lt;b&gt;Bold&lt;/b&gt; Sit", "Bold Sit"),
])
def test_clean_title(store, raw, clean):
    assert store.clean_title(raw) == clean


def test_upsert_cleans_and_repairs_titles(store):
    ev = {"id": "x", "org_id": "o", "org_name": "o", "start_time": "2026-12-27T10:00:00",
          "source": "ical"}
    with store._conn() as c:
        c.execute("INSERT INTO events (id, org_id, org_name, title, start_time, source) "
                  "VALUES ('old', 'o', 'o', 'A&nbsp;<em>B</em>', '2026-12-27T09:00:00', 'ical')")
    store.init_db()  # migration repairs stored titles
    store.upsert_dicts([{**ev, "title": "Open&nbsp;House"}])
    store.upsert_dicts([{**ev, "title": "Open&nbsp;House"}])  # conflict path
    with store._conn() as c:
        titles = {r["id"]: r["title"] for r in c.execute("SELECT id, title FROM events")}
    assert titles == {"old": "A B", "x": "Open House"}
