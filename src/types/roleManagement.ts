
export interface Role {
  id: string;
  name: string;
  description: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface Permission {
  id: string;
  name: string;
  description: string | null;
  module: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface UserRole {
  id: string;
  user_id: string;
  role_id: string;
  created_at: string | null;
  role?: Role; // Optional joined data
}

export interface RolePermission {
  id: string;
  role_id: string;
  permission_id: string;
  created_at: string | null;
  permission?: Permission; // Optional joined data
}
