import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, ArrowRight } from 'lucide-react';

import { Form } from '../components/form/Form';
import { FormField } from '../components/form/FormField';
import { FormTextarea } from '../components/form/FormTextarea';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/ToastProvider';

// 1. Define Schema (Zod)
const transferSchema = z.object({
  recipientEmail: z.string().email("Please enter a valid email address"),
  amount: z.number({ invalid_type_error: "Amount is required" })
    .positive("Amount must be positive")
    .max(10000, "Daily transfer limit is $10,000"),
  memo: z.string().max(100, "Memo is too long").optional(),
});

type TransferFormValues = z.infer<typeof transferSchema>;

export const Transfers = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();

  // 2. Initialize Form
  const form = useForm<TransferFormValues>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      recipientEmail: '',
      memo: '',
    }
  });

  // 3. Handle Submit
  const onSubmit = async (data: TransferFormValues) => {
    setIsLoading(true);
    
    // Simulate API Call
    setTimeout(() => {
      console.log("Payload:", data);
      setIsLoading(false);
      addToast(`Successfully sent $${data.amount} to ${data.recipientEmail}`, "success");
      form.reset();
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Send Money</h2>
        <p className="text-gray-400">Secure, instant P2P transfers.</p>
      </div>

      <GlassCard className="p-8 relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-neon-blue/10 rounded-full blur-3xl pointer-events-none" />

        <Form form={form} onSubmit={onSubmit} className="space-y-6">
          
          <div className="grid gap-6">
            <FormField 
              name="recipientEmail" 
              label="Recipient Email" 
              placeholder="user@example.com"
              autoComplete="off"
            />
            
            <div className="relative">
              <FormField 
                name="amount" 
                label="Amount (USD)" 
                type="number" 
                placeholder="0.00"
                step="0.01"
                className="font-mono text-lg"
              />
              <div className="absolute right-4 top-[38px] text-gray-500 text-sm pointer-events-none">
                USD
              </div>
            </div>

            <FormTextarea 
              name="memo" 
              label="Memo / Note (Optional)" 
              placeholder="What is this for?"
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            <div className="text-xs text-gray-500">
              <p>Daily Limit: $10,000.00</p>
              <p>Processing Time: Instant</p>
            </div>
            
            <Button type="submit" isLoading={isLoading} className="px-8" variant="neon">
              Send Funds <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

        </Form>
      </GlassCard>
    </div>
  );
};