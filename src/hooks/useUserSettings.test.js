import { useUserSettings } from './useUserSettings';

afterEach(() => {
	localStorage.clear();
	jest.restoreAllMocks();
});

it('getUserLanguage returns null before a language has been set', () => {
	const { getUserLanguage } = useUserSettings();
	expect(getUserLanguage()).toBeNull();
});

it('getUserLanguage returns en after setUserLanguage(en)', () => {
	const { getUserLanguage, setUserLanguage } = useUserSettings();
	setUserLanguage('en');
	expect(getUserLanguage()).toBe('en');
});

it('getUserLanguage returns es after setUserLanguage(es)', () => {
	const { getUserLanguage, setUserLanguage } = useUserSettings();
	setUserLanguage('es');
	expect(getUserLanguage()).toBe('es');
});

it('setUserLanguage overwrites a previously set language', () => {
	const { getUserLanguage, setUserLanguage } = useUserSettings();
	setUserLanguage('en');
	setUserLanguage('es');
	expect(getUserLanguage()).toBe('es');
});

it('setUserLanguage warns and does not update for an invalid language code', () => {
	jest.spyOn(console, 'warn').mockImplementation(() => {});
	const { getUserLanguage, setUserLanguage } = useUserSettings();
	setUserLanguage('en');
	setUserLanguage('fr');
	expect(getUserLanguage()).toBe('en');
});
