import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ItemDetail from '../pages/ItemDetail';
import { useNavigate, useParams } from 'react-router-dom';

// Mock the hooks (react-router-dom) inside the component
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useParams: jest.fn(),
    useNavigate: jest.fn(),
}));

const mockItem = {id: 1, name: "Laptop Pro", category: "Electronics", price: 2499};

describe('Item Detail Componebt', () => {
    const mockNavigate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        // Mock the useNavigate
        useNavigate.mockReturnValue(mockNavigate);
    });

    test('displays loading first, then the selected item details', async () => {
        // Mock the route param
        useParams.mockReturnValue({ id: '1' });

        // Mock the remote fetch response
        global.fetch = jest.fn(() =>
            Promise.resolve({
                ok: true,
                json: () =>
                Promise.resolve(mockItem),
            })
        );
        render(<ItemDetail />);

        // Check that the loading message is shown
        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();

        // Wait for details to be loaded
        await waitFor(() => {
            expect(screen.getByTestId('item-detail')).toBeInTheDocument();
            expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
        });

        // Check fetch call
        expect(fetch).toHaveBeenCalledWith('http://localhost:5000/api/items/1');
    });

    test('displays loading first, then redirects to home on fetch fail', async () => {
        useParams.mockReturnValue({ id: '0' });

        // Mock failed fetch
        global.fetch = jest.fn(() =>
            Promise.resolve({
                ok: false,
                status: 404,
            })
        );

        render(<ItemDetail />);

        // Check that the loading message is shown
        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();


        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith('/');
        });
    });
});