import React from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import SlideShowView from './views/slideShow/slideShowView';
import TestScreenComponent from "./views/testPage/testScript";

// All portfolio sections live in one slide show; each slide has its own
// path (/, /projects, /about, /expertises, /contact), unknown paths show Home.
const AppRouter = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route element = { <TestScreenComponent />}  path="/test" />
                <Route element = { <SlideShowView /> }  path="*" />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter;
