import { toast as sonnerToast} from "sonner" 

export function useToast() {
  return {
    toast: (props) => {
      if (props.variant === "destructive") {
        sonnerToast.error(props.description)
      } else {
        sonnerToast.success(props.description)
      }
    },
  }
}