use tauri::path::BaseDirectory;
use tauri::Manager;

// Commande volontairement restreinte : elle ne peut lire que le fichier
// resources/greeting.txt embarque dans le bundle (chemin fixe, pas d'entree
// utilisateur), et n'est invocable depuis le frontend que parce que la
// permission "read-greeting" est accordee explicitement dans
// src-tauri/capabilities/default.json (voir src-tauri/permissions/read-greeting.toml).
#[tauri::command]
fn read_greeting(app: tauri::AppHandle) -> Result<String, String> {
    let path = app
        .path()
        .resolve("resources/greeting.txt", BaseDirectory::Resource)
        .map_err(|e| e.to_string())?;

    std::fs::read_to_string(path).map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![read_greeting])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
