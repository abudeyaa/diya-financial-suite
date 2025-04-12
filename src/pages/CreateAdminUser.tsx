
import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';

const CreateAdminUser = () => {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin123!');
  const [displayName, setDisplayName] = useState('System Admin');
  const [isCreating, setIsCreating] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const createAdminUser = async () => {
    setIsCreating(true);
    try {
      // Create user in auth
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName }
        }
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error('Failed to create user');
      }

      // Insert user into app_users table with admin role
      const { error: insertError } = await supabase
        .from('app_users')
        .insert({
          id: data.user.id,
          email: email,
          display_name: displayName,
          role: 'admin'
        });

      if (insertError) {
        throw insertError;
      }

      toast({
        title: 'Admin Created',
        description: `Admin user ${email} created successfully with password: ${password}`,
        duration: 10000,
      });
      
      setIsCreated(true);
    } catch (error: any) {
      console.error('Error creating admin:', error);
      toast({
        title: 'Error',
        description: 'Failed to create admin: ' + error.message,
        variant: 'destructive',
        duration: 5000,
      });
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Create Admin User</h1>
      
      {isCreated ? (
        <div>
          <div className="p-4 mb-4 bg-green-100 text-green-800 rounded">
            <p className="font-bold">Admin Created Successfully!</p>
            <p>Email: {email}</p>
            <p>Password: {password}</p>
            <p className="mt-2 text-sm">Please save these credentials</p>
          </div>
          <Button onClick={() => navigate('/settings')} className="w-full">
            Go to Settings
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="text" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          
          <div>
            <Label htmlFor="displayName">Display Name</Label>
            <Input 
              id="displayName" 
              type="text" 
              value={displayName} 
              onChange={(e) => setDisplayName(e.target.value)} 
            />
          </div>
          
          <Button 
            onClick={createAdminUser} 
            disabled={isCreating} 
            className="w-full"
          >
            {isCreating ? 'Creating...' : 'Create Admin User'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default CreateAdminUser;
