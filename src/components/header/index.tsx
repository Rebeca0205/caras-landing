import whiteLogo from '../../assets/img/Logo 2.png';
import SuscriptionForm from '../suscriptionForm';
import { AppHeader, HeaderH1, HeaderH2, HeaderIMG, HeadersSection } from './styles';

const Header = ({}) => {
    return (
        <>
            <AppHeader>
                <HeaderIMG src={whiteLogo} alt="Logo de Caras para Header" />    
            </AppHeader>

            <HeadersSection>
                    <article style={{width: "70%", margin: "40px"}}>
                        <HeaderH1>¡Suscríbete a nuestro newsletter!</HeaderH1>
                        <HeaderH2>Recibe en tu correo las últimas novedades, consejos exclusivos 
                        y contenido especial antes que nadie. ¡Únete ahora!</HeaderH2>
                    </article>
                    <SuscriptionForm/>
            </HeadersSection>
        </>
    )
}

export default Header;