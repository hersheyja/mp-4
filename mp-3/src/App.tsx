import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Education from "./pages/Education";
import Experiences from "./pages/Experience";
import Hobbies from "./pages/Hobbies";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";

import styled, { createGlobalStyle } from "styled-components";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

const GlobalStyle = createGlobalStyle`
    body{
        font: normal small-caps bold calc(2px + 2vw)
        "Times New Roman", Helvetica, "Helvetica Neue", sans-serif;
    }
`;

const StyledWrapper = styled.div`
    width: 80vw;
    margin: 0 auto;
    background-color: lightpink;
`;

const StyledContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;

    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;

const StyledMain = styled.main`
    width: 70%;
    background-color: lavenderblush;
    padding: 2%;

    @media screen and (max-width: 1000px){
        width: 100%;
    }
`;

function RootLayout() {
    return (
        <>
            <GlobalStyle />
            <StyledWrapper>
                <Header />
                <StyledContainer>
                    <Nav />
                    <StyledMain>
                        <Outlet />
                    </StyledMain>
                </StyledContainer>
                <Footer />
            </StyledWrapper>
        </>
    );
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "education", element: <Education /> },
            { path: "experience", element: <Experiences /> },
            { path: "projects", element: <Projects /> },
            { path: "hobbies", element: <Hobbies /> },
            { path: "contact", element: <Contact /> },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}

