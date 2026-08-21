import styled from "styled-components";

const AppHeader = styled.header`
    width:100%;
    padding: 20px 50px;
    background-color: ${({ theme }) => theme.colors.darker_red};
    text-align: center;
    box-sizing: border-box;
`
const HeaderIMG = styled.img`
    margin: auto;
    width: 10%;

    @media screen and (max-width: 450px) {
        width: 30%;
    }
`

const HeaderH1 = styled.h1`
    color: #000;

    @media (prefers-color-scheme: dark){
        color: ${({ theme }) => theme.colors.white};
    }
`

const HeaderH2 = styled.h2`
    color: #000;

    @media (prefers-color-scheme: dark){
        color: ${({ theme }) => theme.colors.white};
    }
`

const HeadersSection = styled.section`
    display: flex;
    align-items: center;
    @media screen and (max-width: 450px) {
        flex-direction: column;
    }
`

export{
    AppHeader, HeaderIMG, HeaderH1, HeaderH2, HeadersSection
}