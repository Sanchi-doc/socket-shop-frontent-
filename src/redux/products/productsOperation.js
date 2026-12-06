import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const normalizeProduct = product => ({ ...product, image: product.thumbnail });

const categorySlugs = {
    "men's clothing": 'mens-shirts',
    "women's clothing": 'womens-dresses',
    'watches': 'mens-watches',
    'electronics': 'mobile-accessories'
};

export const productsApi = createApi({
    reducerPath: "products",
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:4001',
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token
            if (token) {
                headers.set('authorization', `Bearer ${token}`)
            } else {
                headers.delete('authorization')
            }
            return headers
        }
    }),
    tagTypes: ['products'],
    endpoints: builder => ({
        getCategories: builder.query({
            query: () => ({
                method: 'GET',
                url: `/api/products/categories`
            }),
            providesTags: ['products']
        }),
        getMenProducts: builder.query({
            query: () => ({
                method: 'GET',
                url: `https://dummyjson.com/products/category/mens-shirts`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct),
            providesTags: ['products']
        }),
        getJeweleryProduct: builder.query({
            query: () => ({
                method: "GET",
                url: `https://dummyjson.com/products/category/mens-watches`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct)
        }),
        getWemanProduct: builder.query({
            query: () => ({
                method: "GET",
                url: `https://dummyjson.com/products/category/womens-dresses`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct)
        }),
        getElectronicsProduct: builder.query({
            query: () => ({
                method: "GET",
                url: `https://dummyjson.com/products/category/mobile-accessories`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct)
        }),
        getSingleProduct: builder.query({
            query: (id) => ({
                method: "GET",
                url: `https://dummyjson.com/products/${id}`
            }),
            transformResponse: normalizeProduct,
            providesTags: ['products']
        }),
        getPopularProducts: builder.query({
            query: (limit = 8) => ({
                method: "GET",
                url: `https://dummyjson.com/products?limit=${limit}&sortBy=rating&order=desc`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct),
            providesTags: ['products']
        }),
        searchProducts: builder.query({
            query: (q) => ({
                method: "GET",
                url: `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=40`
            }),
            transformResponse: (response) => response.products.map(normalizeProduct),
            providesTags: ['products']
        }),
        getProductsCategory: builder.query({
            query: (category) => ({
                method: "GET",
                url: `https://dummyjson.com/products/category/${categorySlugs[category] ?? category}`
            }),
            transformResponse: (response) => ({ ...response, products: response.products.map(normalizeProduct) }),
            providesTags: ['products']
        })
    })
})
export const { useGetCategoriesQuery, useGetMenProductsQuery, useGetJeweleryProductQuery, useGetWemanProductQuery, useGetElectronicsProductQuery, useGetSingleProductQuery, useGetProductsCategoryQuery, useGetPopularProductsQuery, useSearchProductsQuery } = productsApi
