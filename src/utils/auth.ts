export async function logout(): Promise<void> {
  try {
    // Informar al servidor para invalidar la sesión si existe
    await fetch('api/auth.php?action=logout', { method: 'POST' });
  } catch (e) {
    // Ignorar errores de red; seguimos limpiando local
    console.warn('Logout request failed:', e);
  }

  // Limpiar credenciales locales y recargar para restablecer estado
  try {
    localStorage.removeItem('planea_token');
  } catch (e) {
    console.warn('Could not remove planea_token from localStorage', e);
  }

  // Forzar recarga para que la app detecte la sesión cerrada
  window.location.reload();
}
