// Auth types
export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name?: string;
  alias: string;
}

export interface AuthResponse {
  token: string;
  refresh_token: string;
}

// Groups types
export interface Group {
  id: string;
  name: string;
  emoji?: string;
  currency: string;
  created_by: string;
  created_at: string;
  is_archived: boolean;
}

export interface GroupMember {
  user_id: string;
  role: "admin" | "member";
}

// Expenses types
export interface Expense {
  id: string;
  group_id: string;
  paid_by: string;
  description: string;
  total_amount: number;
  currency: string;
  created_at: string;
}

export interface Balance {
  user_id: string;
  balance: number;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  first_name: string;
  last_name?: string;
  alias: string;
  email: string;
  password: string;
}

export interface CreateGroupForm {
  name: string;
  emoji?: string;
  currency: string;
}

export interface CreateExpenseForm {
  description: string;
  total_amount: number;
  currency: string;
}
