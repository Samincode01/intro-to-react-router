import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Sidebbar from '../Sidebar/Sidebbar';
import './root.css'
const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className='root-main'>
                <Sidebbar></Sidebbar>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;