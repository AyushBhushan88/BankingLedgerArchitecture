import { useFormContext } from "react-hook-form";
import { Input } from "../ui/Input";
import { ComponentProps } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
  name: string;
  label: string;
}

export const FormField = ({ name, label, className, ...props }: FormFieldProps) => {
  const { register, formState: { errors } } = useFormContext();
  
  // Access nested errors safely (e.g., 'address.city')
  const error = name.split('.').reduce((obj, key) => obj?.[key], errors as any);

  return (
    <Input
      label={label}
      error={error?.message as string}
      className={className}
      {...register(name, { 
        valueAsNumber: props.type === 'number' 
      })}
      {...props}
    />
  );
};