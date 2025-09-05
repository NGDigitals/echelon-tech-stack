import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { DataProvider } from '../state/DataContext';
import { BrowserRouter as Router } from 'react-router-dom';
import Items from '../pages/Items';

const mockItemsPage1 = {
    items: [
        {id: 1, name: "Laptop Pro", category: "Electronics", price: 2499},
        {id: 2, name: "Desktop Pro", category: "Electronics", price: 1599},
    ],
    totalItems: 4,
    totalPages: 2,
};

const mockItemsPage2 = {
    items: [
        {id: 1, name: "Apple Watch Pro", category: "Electronics", price: 499},
        {id: 2, name: "Samsung Watch Pro", category: "Electronics", price: 599},
    ],
    totalItems: 4,
    totalPages: 2,
};

beforeEach(() => {
    global.fetch = jest.fn((url) => {
        if (url.includes('page=1')) {
            return Promise.resolve({
                json: () => Promise.resolve(mockItemsPage1),
            });
        } else if (url.includes('page=2')) {
            return Promise.resolve({
                json: () => Promise.resolve(mockItemsPage2),
            });
        }
    });
});

afterEach(() => {
    jest.clearAllMocks();
});

describe('Items Component', () => {
    test('displays loading first, then a list of users and performs pagination operations', async () => {
        render(
            <Router>
                <DataProvider>
                    <Items />
                </DataProvider>
            </Router>
        );

        // Check that the loading message is shown
        expect(screen.getByText(/loading.../i)).toBeInTheDocument();

        // Wait for items to be loaded
        await waitFor(() => {
            const items = screen.getAllByTestId('list-item');
            expect(items).toHaveLength(2);
            expect(items[0]).toHaveTextContent('Laptop Pro');
            expect(items[1]).toHaveTextContent('Desktop Pro');
        });

        // Test pagination Next Button
        const nextBtn = screen.getByRole('button', { name: /next/i });
        fireEvent.click(nextBtn);

        // Wait for the second page items
        await waitFor(() => {
            const items = screen.getAllByTestId('list-item');
            expect(items).toHaveLength(2);
            expect(items[0]).toHaveTextContent('Apple Watch Pro');
            expect(items[1]).toHaveTextContent('Samsung Watch Pro');
        });

        // Test pagination Previous Button
        const prevBtn = screen.getByRole('button', { name: /previous/i });
        fireEvent.click(prevBtn);

        // Wait for the first page items
        await waitFor(() => {
            const items = screen.getAllByTestId('list-item');
            expect(items[0]).toHaveTextContent('Laptop Pro');
            expect(items[1]).toHaveTextContent('Desktop Pro');
        });
    });
});