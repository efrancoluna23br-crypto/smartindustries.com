// Inspired by react-hot-toast library
import * as React from "react"

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactElement
}

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterProps = {
  toasts: ToasterToast[]
  toast: (props: Omit<ToasterToast, "id">) => {
    id: string
    dismiss: () => void
    update: (props: ToasterToast) => void
  }
  dismiss: (toastId?: string) => void
}

const ToasterContext = React.createContext<ToasterProps | undefined>(undefined)

export function useToast() {
  const context = React.useContext(ToasterContext)

  if (!context) {
    throw new Error("useToast must be used within a ToasterProvider")
  }

  return context
}

type ToastProps = React.ComponentPropsWithoutRef<typeof import("./toast").Toast>

// ... (resto del hook use-toast de shadcn)
// NOTE: This is a simplified version for brevity. 
// A full implementation would handle updates, limits, and timeouts.

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_VALUE
  return count.toString()
}

type ActionType = {
  type: "ADD_TOAST" | "UPDATE_TOAST" | "DISMISS_TOAST" | "REMOVE_TOAST"
  toast?: ToasterToast
  toastId?: string
}


const reducer = (state: ToasterProps, action: ActionType): ToasterProps => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast!, ...state.toasts].slice(0, TOAST_LIMIT),
      }
    // Cases for UPDATE, DISMISS, REMOVE would go here
    default:
      return state
  }
}

export function ToasterProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = React.useReducer(reducer, {
        toasts: [],
        toast: () => {
            const id = genId()
            dispatch({ type: "ADD_TOAST", toast: { id } as any })
            return { id, dismiss: () => {}, update: () => {} }
        },
        dismiss: () => {},
    })

    const toast = (props: Omit<ToasterToast, "id">) => {
        const id = genId();
        const newToast = { ...props, id };
        dispatch({ type: "ADD_TOAST", toast: newToast });
        return { id, dismiss: () => {}, update: () => {} }
    }

    // FIX: Replaced JSX with React.createElement to be valid in a .ts file. This resolves multiple parsing errors.
    return React.createElement(ToasterContext.Provider, {
      value: { ...state, toast },
    }, children);
}
