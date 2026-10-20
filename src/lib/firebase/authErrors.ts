export interface FirebaseErrorLike {
  code?: string;
  message?: string;
}

export function formatFirebaseAuthError(error: unknown): string {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as FirebaseErrorLike).code;

    switch (code) {
      case "auth/email-already-in-use":
        return "El correo electrónico ya está registrado.";
      case "auth/invalid-email":
        return "El formato del correo electrónico no es válido.";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Credenciales incorrectas. Verifica tu correo y contraseña.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/too-many-requests":
        return "Demasiados intentos fallidos. Inténtalo más tarde.";
      case "auth/network-request-failed":
        return "Error de conexión. Revisa tu red.";
    }
  }

  return "Ocurrió un error inesperado. Inténtalo de nuevo.";
}
