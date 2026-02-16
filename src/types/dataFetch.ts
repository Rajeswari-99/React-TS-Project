export type User = {
  id: number;
  name: string;
  role: 'Admin' | 'Editor' | 'Viewer' | string;
}

export type UsersResponse = {
  users: User[];
  meta: {
    count: number;
    generatedAt: string; 
  };
}
