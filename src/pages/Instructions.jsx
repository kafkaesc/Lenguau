import H2 from 'elements/H2';
import LenguaSpan from 'elements/LenguaSpan';
import P from 'elements/P';
import AppBody from 'layout/AppBody';
import LenguaToggle from 'layout/LenguaToggle';
import PageTitle from 'layout/PageTitle';

/**
 * @returns {JSX.Element} Page-level JSX component for the instructions page
 */
export default function Instructions() {
	const en = (
		<div className="mt-2">
			<H2>Duo Match</H2>
			<P>
				The Duo Match exercise will present two columns of vocabulary: English
				on the left and Spanish on the right. You can match pairs by clicking
				the matching buttons in the left and right columns. When all pairs on
				screen have been matched, another round will load. After you have
				matched all items in the vocabulary set the game will finish.
			</P>
			<H2>Grid Match</H2>
			<P>
				The Grid Match exercise will present a grid of buttons&mdash;4x3 on
				desktop and 3x4 on mobile. Half the buttons will be in Spanish and the
				other half will be the matching English word. You can click any two
				buttons at a time to make a match. Once all 12 buttons have been
				correctly matched a new round will load with 12 new buttons. Once all
				vocabulary has been matched for the selected category the game will
				finish.
			</P>
		</div>
	);
	const es = (
		<div className="mt-2">
			<H2>Emparejar en columnas</H2>
			<P>
				El ejercicio Emparejar en columnas presenta dos columnas de vocabulario:
				inglés a la izquierda y español a la derecha. Puedes emparejar las
				palabras haciendo clic en los botones de las columnas izquierda y
				derecha. Cuando todos los pares de la pantalla estén emparejados, se
				cargará otra ronda. Después de que hayas emparejado todas las palabras
				de la categoría, el juego acabará.
			</P>
			<H2>Emparejar en la cuadrícula</H2>
			<P>
				El ejercicio Emparejar en la cuadrícula presenta una cuadrícula de
				botones&mdash;4x3 (computadora de escritorio) y 3x4 (móvil). La mitad de
				los botones serán palabras en español, y la otra mitad serán las
				palabras que hacen par en inglés. Puedes hacer clic en dos botones a la
				vez para crear un par. Cuando hayas emparejado correctamente los 12
				botones, se cargará una ronda nueva con 12 botones nuevos. Cuando hayas
				emparejado todo el vocabulario de la categoría seleccionada, el juego
				acabará.
			</P>
		</div>
	);

	return (
		<AppBody>
			<PageTitle>
				<LenguaSpan en="Instructions" es="Instrucciones" />
			</PageTitle>
			<div className="text-center">
				<LenguaToggle />
			</div>
			<LenguaSpan en={en} es={es} />
		</AppBody>
	);
}
