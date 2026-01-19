import type { UserInterface } from "../components/UserInterface";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async (): Promise<UserInterface[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};

async function delay<T>(ms: number, value: T): Promise<T> {
    return new Promise(resolve =>
        setTimeout(() => resolve(value), ms)
    );
}
const result = await delay(1000, "done");
console.log("🚀 ~ userApi.ts:21 ~ result:", result)

