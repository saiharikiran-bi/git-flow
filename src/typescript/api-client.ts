/**
 * Sample API Client
 * Demonstrates TypeScript features including interfaces, generics, async/await, and error handling.
 */

interface ApiResponse<T> {
    data: T;
    status: number;
    message: string;
    success: boolean;
}

interface User {
    id: number;
    name: string;
    email: string;
    createdAt: string;
}

interface CreateUserRequest {
    name: string;
    email: string;
}

interface UpdateUserRequest {
    name?: string;
    email?: string;
}

class ApiError extends Error {
    constructor(
        message: string,
        public status: number,
        public response?: any
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

class ApiClient {
    private baseUrl: string;
    private defaultHeaders: Record<string, string>;

    constructor(baseUrl: string = 'https://jsonplaceholder.typicode.com') {
        this.baseUrl = baseUrl;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
        };
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {
        const url = `${this.baseUrl}${endpoint}`;
        const config: RequestInit = {
            ...options,
            headers: {
                ...this.defaultHeaders,
                ...options.headers,
            },
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new ApiError(
                    data.message || 'Request failed',
                    response.status,
                    data
                );
            }

            return {
                data,
                status: response.status,
                message: 'Success',
                success: true,
            };
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }
            throw new ApiError(
                error instanceof Error ? error.message : 'Unknown error',
                0
            );
        }
    }

    // User API methods
    async getUsers(): Promise<ApiResponse<User[]>> {
        return this.request<User[]>('/users');
    }

    async getUser(id: number): Promise<ApiResponse<User>> {
        return this.request<User>(`/users/${id}`);
    }

    async createUser(userData: CreateUserRequest): Promise<ApiResponse<User>> {
        return this.request<User>('/users', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }

    async updateUser(
        id: number,
        userData: UpdateUserRequest
    ): Promise<ApiResponse<User>> {
        return this.request<User>(`/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(userData),
        });
    }

    async deleteUser(id: number): Promise<ApiResponse<void>> {
        return this.request<void>(`/users/${id}`, {
            method: 'DELETE',
        });
    }

    // Generic CRUD methods
    async get<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint);
    }

    async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'DELETE',
        });
    }
}

// Utility functions
export const apiUtils = {
    async withRetry<T>(
        operation: () => Promise<T>,
        maxRetries: number = 3,
        delay: number = 1000
    ): Promise<T> {
        let lastError: Error;

        for (let i = 0; i < maxRetries; i++) {
            try {
                return await operation();
            } catch (error) {
                lastError = error as Error;
                if (i < maxRetries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
                }
            }
        }

        throw lastError!;
    },

    async withTimeout<T>(
        operation: Promise<T>,
        timeoutMs: number = 5000
    ): Promise<T> {
        const timeout = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Request timeout')), timeoutMs)
        );

        return Promise.race([operation, timeout]);
    },
};

// Example usage
export async function demonstrateApiClient() {
    const client = new ApiClient();

    try {
        // Get all users
        console.log('Fetching users...');
        const usersResponse = await client.getUsers();
        console.log(`Found ${usersResponse.data.length} users`);

        // Get a specific user
        console.log('Fetching user with ID 1...');
        const userResponse = await client.getUser(1);
        console.log('User:', userResponse.data);

        // Create a new user
        console.log('Creating new user...');
        const newUserResponse = await client.createUser({
            name: 'John Doe',
            email: 'john@example.com',
        });
        console.log('Created user:', newUserResponse.data);

    } catch (error) {
        if (error instanceof ApiError) {
            console.error(`API Error: ${error.message} (Status: ${error.status})`);
        } else {
            console.error('Unexpected error:', error);
        }
    }
}

export { ApiClient, ApiError };
export type { ApiResponse, User, CreateUserRequest, UpdateUserRequest };

