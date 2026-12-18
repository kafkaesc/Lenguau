import LenguaSpan from 'elements/LenguaSpan';
import MenuButton from 'elements/MenuButton';

export default function MainMenu() {
	return (
		<nav>
			<ul>
				<MenuButton to="/DuoMatch/Select-Category">
					<LenguaSpan en="Duo Match" es="Emparejar en columnas" />
				</MenuButton>
				<MenuButton to="/GridMatch/Select-Category">
					<LenguaSpan en="Grid Match" es="Emparejar en la cuadrícula" />
				</MenuButton>
				<MenuButton to="/Instructions">
					<LenguaSpan en="Instructions" es="Instrucciones" />
				</MenuButton>
				<MenuButton to="/About">
					<LenguaSpan en="About" es="Acerca de" />
				</MenuButton>
			</ul>
		</nav>
	);
}
