import { createBrowserRouter } from "react-router-dom";
import ShopApplicationWrapper from "./Pages/ShopApplicationWrapper.js";
import Shop from "./Shop.js";
import ProductsListPage from "./Pages/ProductsListPage/ProductsListPage.js";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <ShopApplicationWrapper />,
        children: [
            {
                path: '/',
                element: <Shop />
            },
            {
                path: '/women',
                element: <ProductsListPage categoryType="WOMEN" />
            },
            {
                path: '/men',
                element: <ProductsListPage  categoryType="MEN"/>
            }

        ]
    }
])