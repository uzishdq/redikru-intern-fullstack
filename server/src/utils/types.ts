export type TUser = {
  id: string;
  email: string;
  password: string;
  created_at: string;
};

export type TProduct = {
  id: string;
  name: string;
  description: string | null;
  user_id: string;
  created_at: string;
  updated_at: string | null;
};
