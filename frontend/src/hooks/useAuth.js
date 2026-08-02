import { useAuthContext } from "../context/AuthContext";

// Thin convenience wrapper so components can `import { useAuth } from
// "../hooks/useAuth"` without knowing about the underlying context.
const useAuth = () => useAuthContext();

export default useAuth;
