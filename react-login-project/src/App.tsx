import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login/Login";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import Layout from "./Components/Layout";
import PrivateRoute from "./Routes/PrivateRoute";
import Categories from "./Pages/Categories/Categories";
import Signup from "./Pages/Login/Signup";
import RecoverPassword from "./Pages/Login/Recover-Password";
import NewRecordForm from "./Pages/NewRecordForm";
import CategoriesEdit from "./Pages/Categories/CategoriesEdit";
import RestablecerContrasena from "./Pages/Login/RestablecerConstrasena";
import CreateUserDocument from "./Pages/Documents/CreateUserDocumentPage";
import UsersMainPage from "./Pages/Users/UsersMainPage";
import UserDetailPage from "./Pages/Users/UserDetailPage";
import CreateUserDocumentPage from "./Pages/Documents/CreateUserDocumentPage";
import InactiveUserDocumentPage from "./Pages/Documents/InactiveUserDocument.Page";

function RootRoute() {
    return sessionStorage.getItem("token")
        ? <Navigate to="/home" replace />
        : <Login />;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<RootRoute />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/recover-password" element={<RecoverPassword />}></Route>
                <Route path="/reset-password" element={<RestablecerContrasena />}></Route>
                <Route
                    element={
                        <PrivateRoute>
                            <Layout />
                        </PrivateRoute>
                    }
                >
                    <Route path="/home" element={<Home />} />
                    <Route path="/servicios" element={<Services />} />
                    <Route path="/categorias" element={<Categories />} />

                    <Route path="/categories/new" element={<NewRecordForm page="categories" />} />
                    <Route path="/categories/edit/:id" element={<CategoriesEdit />} />

                    <Route path="/services/new" element={<NewRecordForm page="services" />} />
                    <Route path="/services/edit/:id" element={<NewRecordForm page="services" />} />

                    <Route path="/providers/new" element={<NewRecordForm page="providers" />} />

                    <Route path="/documents/new/:id" element={<CreateUserDocumentPage />} />
                    <Route path="/documents/enable/:id" element={<InactiveUserDocumentPage />} />


                    <Route path="/usuarios" element={<UsersMainPage />} />
                    <Route path="/usuarios/details/:id" element={<UserDetailPage />} />
                    
                </Route>
            </Routes>
        </BrowserRouter>
    );
}