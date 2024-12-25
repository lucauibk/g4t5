/**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
import logo from '../logo.svg';
import '../styles/App.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import {Message} from 'primereact/message';
import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import {FooterComponent} from "../components/FooterComponent";
import ShiftPlan from "../components/ShiftPlan";
import PersonCellComponent from "../components/PersonCellComponent";

/**
 * The home page of the application.
 */
class HomePage extends React.Component {
    render() {
        return (
            <div>
                <NavbarComponent />
                <div className="App">
                    <div className="homepage-container">
                        <div className="top-pane">
                            <div className="days-container">
                                <span>Sunday</span>
                                <span>Monday</span>
                                <span>Tuesday</span>
                                <span>Wednesday</span>
                                <span>Thursday</span>
                                <span>Friday</span>
                                <span>Saturday</span>
                            </div>
                        </div>
                        <div className="content-pane">
                            <div className="left-pane">
                                <PersonCellComponent
                                    person={{
                                        name: "Andrea Aachen",
                                        role: "Service",
                                        score: 9.50,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "service",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Karoline Berger",
                                        role: "Service",
                                        score: 10.33,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "service",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Herb Zeilstraffer",
                                        role: "Kiosk",
                                        score: 6.25,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "kiosk",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Sabrina Wesely",
                                        role: "Service Fish",
                                        score: 5.50,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "servicefish",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Jacob Flügel",
                                        role: "McCafe",
                                        score: 4.00,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "mcafe",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Dieter Kraumer",
                                        role: "McCafe",
                                        score: 2.32,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "mcafe",
                                    }}
                                />

                                <PersonCellComponent
                                    person={{
                                        name: "Karl Demmayer",
                                        role: "Management",
                                        score: 0.00,
                                        avatarUrl: "https://via.placeholder.com/40",
                                        section: "management",
                                    }}
                                />
                            </div>
                            <div className="right-pane">
                                <ShiftPlan/>
                            </div>
                        </div>
                    </div>
                </div>
                <FooterComponent/>
            </div>
        );
    }
}

export default HomePage;
