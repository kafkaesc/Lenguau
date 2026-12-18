import { useTutorialHistory } from './useTutorialHistory';

afterEach(() => localStorage.clear());

it('checkGridMatchComplete returns false before it has been set', () => {
	const { checkGridMatchComplete } = useTutorialHistory();
	expect(checkGridMatchComplete()).toBe(false);
});

it('checkTcMatchComplete returns false before it has been set', () => {
	const { checkTcMatchComplete } = useTutorialHistory();
	expect(checkTcMatchComplete()).toBe(false);
});

it('checkGridMatchComplete returns true after setGridMatchComplete(true)', () => {
	const { checkGridMatchComplete, setGridMatchComplete } = useTutorialHistory();
	setGridMatchComplete(true);
	expect(checkGridMatchComplete()).toBe(true);
});

it('checkTcMatchComplete returns true after setTcMatchComplete(true)', () => {
	const { checkTcMatchComplete, setTcMatchComplete } = useTutorialHistory();
	setTcMatchComplete(true);
	expect(checkTcMatchComplete()).toBe(true);
});

it('checkGridMatchComplete returns false after setGridMatchComplete(false)', () => {
	const { checkGridMatchComplete, setGridMatchComplete } = useTutorialHistory();
	setGridMatchComplete(true);
	setGridMatchComplete(false);
	expect(checkGridMatchComplete()).toBe(false);
});

it('checkTcMatchComplete returns false after setTcMatchComplete(false)', () => {
	const { checkTcMatchComplete, setTcMatchComplete } = useTutorialHistory();
	setTcMatchComplete(true);
	setTcMatchComplete(false);
	expect(checkTcMatchComplete()).toBe(false);
});

it('Grid match and two column match completion are tracked independently', () => {
	const { checkGridMatchComplete, checkTcMatchComplete, setGridMatchComplete } =
		useTutorialHistory();
	setGridMatchComplete(true);
	expect(checkGridMatchComplete()).toBe(true);
	expect(checkTcMatchComplete()).toBe(false);
});
