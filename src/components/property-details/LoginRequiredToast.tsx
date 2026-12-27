import { Button } from "@/src/components/ui/button";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

interface LoginRequiredToastProps {
  show: boolean;
  action: string;
  onClose: () => void;
}

export const LoginRequiredToast = ({
  show,
  action,
  onClose,
}: LoginRequiredToastProps) => {
  const router = useRouter();

  if (!show) return null;

  const handleSignIn = () => {
    router.push("/auth/signin");
    onClose();
  };

  const handleSignUp = () => {
    router.push("/auth/signup");
    onClose();
  };

  return (
    <div role="alert" className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)]">
      <div className="bg-white border border-haven-navy/30 rounded-3xl shadow-lg p-4 max-w-sm w-full flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-haven-navy">Login Required</h3>
          <button
            aria-label="Close sign-in prompt" onClick={onClose}
            className="text-haven-navy hover:text-haven-navy/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-haven-navy/80 text-sm mb-4">
          You need to be logged in to {action}. Please sign in to continue.
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1 bg-haven-action hover:bg-haven-deep/90 text-white text-xs"
            onClick={handleSignIn}
          >
            Sign In
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-haven-action text-haven-navy hover:bg-haven-mist text-xs"
            onClick={handleSignUp}
          >
            Sign Up
          </Button>
        </div>
      </div>
    </div>
  );
};
