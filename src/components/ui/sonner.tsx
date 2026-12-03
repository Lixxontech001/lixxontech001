import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-[#111114] group-[.toaster]:text-[#F4F4F5] group-[.toaster]:border-white/[0.12] group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-[#A1A1AA]",
          actionButton: "group-[.toast]:bg-zinc-100 group-[.toast]:text-zinc-950",
          cancelButton: "group-[.toast]:bg-[#141418] group-[.toast]:text-[#A1A1AA]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
