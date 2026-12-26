// The planner's items, with undo.
export function createStore(items = []) {
  let state = { items: structuredClone(items), nextId: Math.max(0, ...items.map(item => item.id || 0)) + 1 };
  const history = [];

  function change(edit) {
    history.push({ ...state, items: [...state.items] });
    edit(state);
  }

  return {
    get items() { return state.items; },
    add(item) {
      change(next => {
        next.items = [...next.items, { due: null, done: false, notes: '', ...item, id: next.nextId }];
        next.nextId++;
      });
    },
    remove(id) {
      change(next => { next.items = next.items.filter(item => item.id !== id); });
    },
    edit(id, fields) {
      change(next => {
        const item = next.items.find(entry => entry.id === id);
        if (item) Object.assign(item, fields);
      });
    },
    replaceAll(list) {
      change(next => {
        next.items = list.map(item => item.id ? item : { ...item, id: next.nextId++ });
      });
    },
    undo() {
      if (!history.length) return false;
      state = history.pop();
      return true;
    }
  };
}
