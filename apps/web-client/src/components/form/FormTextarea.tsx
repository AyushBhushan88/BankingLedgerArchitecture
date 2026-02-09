import { useFormContext } from "react-hook-form";
import { cn } from "../../lib/utils";

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label: string;
}

export const FormTextarea = ({ name, label, className, ...props }: FormTextareaProps) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="space-y-2 w-full">
      <label className="text-sm font-medium text-gray-400 ml-1">{label}</label>
      <textarea
        className={cn(
          "glass-input flex w-full rounded-xl px-4 py-3 text-sm placeholder:text-gray-600 focus:outline-none min-h-[100px] resize-none transition-all duration-300",
          error && "border-red-500/50 focus:border-red-500",
          className
        )}
        {...register(name)}
        {...props}
      />
      {error && <p className="text-xs text-red-400 ml-1">{error.message as string}</p>}
    </div>
  );
};