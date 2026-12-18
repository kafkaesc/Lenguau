import LenguaSpan from 'elements/LenguaSpan';
import MenuButton from 'elements/MenuButton';

export default function MainMenu() {
	return (
		<nav>
			<ul>
				<MenuButton to="/DuoMatch/Select-Category">
					<LenguaSpan en="Duo Match" es="Combinar los dúos" />
				</MenuButton>
				<MenuButton to="/GridMatch/Select-Category">
					<LenguaSpan en="Grid Match" es="Combinar en la cuadrícula" />
				</MenuButton>
				<MenuButton to="/Instructions">
					<LenguaSpan en="Instructions" es="Las instrucciones" />
				</MenuButton>
				<MenuButton to="/About">
					<LenguaSpan en="About" es="Sobre este sitio" />
				</MenuButton>
			</ul>
		</nav>
	);
}
