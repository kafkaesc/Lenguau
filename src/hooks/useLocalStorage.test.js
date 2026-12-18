import { useLocalStorage } from './useLocalStorage';

afterEach(() => localStorage.clear());

it('Returns null for a key that has not been set', () => {
	const { get } = useLocalStorage();
	expect(get('missing')).toBeNull();
});

it('Sets and gets a string value', () => {
	const { set, get } = useLocalStorage();
	set('color', 'blue');
	expect(get('color')).toBe('blue');
});

it('Sets and gets a number value', () => {
	const { set, get } = useLocalStorage();
	set('count', 42);
	expect(get('count')).toBe(42);
});

it('Sets and gets a boolean value', () => {
	const { set, get } = useLocalStorage();
	set('flag', true);
	expect(get('flag')).toBe(true);
});

it('Overwrites an existing value with set', () => {
	const { set, get } = useLocalStorage();
	set('color', 'blue');
	set('color', 'red');
	expect(get('color')).toBe('red');
});

it('Stores null when set is called with undefined', () => {
	const { set, get } = useLocalStorage();
	set('key', undefined);
	expect(get('key')).toBeNull();
});

it('Adds a single value to a new key without the array flag', () => {
	const { add, get } = useLocalStorage();
	add('word', 'perro');
	expect(get('word')).toBe('perro');
});

it('Adds a value into an array when the array flag is true', () => {
	const { add, get } = useLocalStorage();
	add('words', 'perro', true);
	expect(get('words')).toEqual(['perro']);
});

it('Appends to an existing array', () => {
	const { add, get } = useLocalStorage();
	add('words', 'perro', true);
	add('words', 'gato');
	expect(get('words')).toEqual(['perro', 'gato']);
});

it('Wraps an existing non-array value into an array when adding', () => {
	const { add, get } = useLocalStorage();
	add('word', 'perro');
	add('word', 'gato');
	expect(get('word')).toEqual(['perro', 'gato']);
});

it('Clears a specific key', () => {
	const { set, get, clear } = useLocalStorage();
	set('color', 'blue');
	clear('color');
	expect(get('color')).toBeNull();
});

it('clearAll removes all stored values', () => {
	const { set, get, clearAll } = useLocalStorage();
	set('color', 'blue');
	set('count', 42);
	clearAll();
	expect(get('color')).toBeNull();
	expect(get('count')).toBeNull();
});
