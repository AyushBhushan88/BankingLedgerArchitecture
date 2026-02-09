import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Save, X, User, Bell, Shield, Phone, Mail } from 'lucide-react';

import { useUser, useUpdateUser } from '../hooks/api/useUser';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';

// Validation Schema
const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is too short"),
  notifications: z.boolean(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export const Settings = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { data: user, isLoading } = useUser();
  const mutation = useUpdateUser();

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    values: user || { name: '', email: '', phone: '', notifications: false }, // Auto-fill when data loads
  });

  const onSubmit = (data: ProfileForm) => {
    mutation.mutate(data);
    setIsEditing(false); // Exit edit mode immediately (Optimistic UI)
  };

  const handleCancel = () => {
    form.reset(); // Revert form to data
    setIsEditing(false);
  };

  if (isLoading) return <div className="text-white p-8">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Account Settings</h2>
          <p className="text-gray-400">Manage your identity and preferences.</p>
        </div>
        
        {/* Edit / Save Actions */}
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="ghost" className="gap-2">
            <Edit2 size={16} /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleCancel} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-900/20 border-red-900/30">
              <X size={16} className="mr-2" /> Cancel
            </Button>
            <Button onClick={form.handleSubmit(onSubmit)} variant="neon" className="gap-2">
              <Save size={16} /> Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar & Summary */}
        <GlassCard className="flex flex-col items-center text-center p-8 h-fit">
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple p-1 mb-4 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
               <User size={48} className="text-gray-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">{user?.name}</h3>
          <p className="text-neon-blue text-sm mb-4">Premium Member</p>
          <Badge variant="success">Identity Verified</Badge>
        </GlassCard>

        {/* Right Column: The Form */}
        <GlassCard className="md:col-span-2 relative overflow-hidden">
          <form className="space-y-6">
            
            {/* Personal Info Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                <Shield size={18} className="text-neon-purple" /> Personal Information
              </h3>
              
              <div className="grid gap-4">
                <Input 
                  label="Full Name" 
                  {...form.register('name')} 
                  disabled={!isEditing}
                  className={!isEditing ? "border-transparent bg-transparent pl-0" : ""}
                  error={form.formState.errors.name?.message}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="relative">
                      <Mail size={16} className="absolute top-10 left-3 text-gray-500 z-10" />
                      <Input 
                        label="Email Address" 
                        {...form.register('email')} 
                        disabled={!isEditing}
                        className={!isEditing ? "border-transparent bg-transparent pl-0" : "pl-9"}
                        error={form.formState.errors.email?.message}
                      />
                   </div>
                   <div className="relative">
                      <Phone size={16} className="absolute top-10 left-3 text-gray-500 z-10" />
                      <Input 
                        label="Phone Number" 
                        {...form.register('phone')} 
                        disabled={!isEditing}
                        className={!isEditing ? "border-transparent bg-transparent pl-0" : "pl-9"}
                        error={form.formState.errors.phone?.message}
                      />
                   </div>
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                <Bell size={18} className="text-neon-purple" /> Preferences
              </h3>
              
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-400">Receive transaction alerts</p>
                </div>
                {isEditing ? (
                  <input 
                    type="checkbox" 
                    {...form.register('notifications')}
                    className="w-5 h-5 accent-neon-blue rounded cursor-pointer"
                  />
                ) : (
                  <Badge variant={user?.notifications ? "success" : "warning"}>
                    {user?.notifications ? "Enabled" : "Disabled"}
                  </Badge>
                )}
              </div>
            </div>

          </form>

          {/* Mutation Loading Overlay */}
          <AnimatePresence>
            {mutation.isPending && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                  <p className="text-neon-blue text-sm font-medium">Syncing Ledger...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </div>
  );
};