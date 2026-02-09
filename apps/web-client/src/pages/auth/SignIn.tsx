import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/useAuthStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { GlassCard } from "../../components/ui/GlassCard";
import { Background } from "../../components/Background";
import { useToast } from "../../components/ui/ToastProvider";

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const SignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();

  // Grab the "intended destination" from state, or default to dashboard
  // This is the magic line for better UX
  const from = location.state?.from?.pathname || "/dashboard";

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: any) => {
    setIsLoading(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      
      // 1. Set Auth
      setAuth("mock-jwt-token-123", { email: data.email });
      
      // 2. Notify
      addToast("Session initialized successfully", "success");
      
      // 3. Redirect back to where they wanted to go
      navigate(from, { replace: true });
      
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <Background />
      
      <GlassCard className="w-full max-w-md border-t border-white/10 shadow-2xl backdrop-blur-2xl">
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white"
          >
            FinVault
          </motion.h1>
          <p className="text-gray-400 mt-2">Access the immutable ledger</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input 
            label="Email" 
            placeholder="user@finvault.com" 
            {...register("email")} 
            error={errors.email?.message as string} 
          />
          <Input 
            type="password" 
            label="Password" 
            placeholder="••••••••" 
            {...register("password")} 
            error={errors.password?.message as string} 
          />
          
          <Button type="submit" className="w-full h-12 text-base shadow-[0_0_30px_rgba(0,240,255,0.2)]" isLoading={isLoading}>
            Initialize Session
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-sm text-gray-500">
            Need an account? <Link to="/register" className="text-neon-blue hover:text-white transition-colors">Request Access</Link>
          </p>
        </div>
      </GlassCard>
    </div>
  );
};