import os
import zipfile

target_dir = r"C:\Users\user\Desktop\API Market place"
output_zip = r"C:\Users\user\Desktop\API Market place.zip"

print(f"Creating TrainPlex-compliant archive for: {target_dir}")
print(f"Destination zip file: {output_zip}")

if os.path.exists(output_zip):
    try:
        os.remove(output_zip)
        print("Removed previous zip.")
    except Exception as e:
        print(f"Warning removing previous zip: {e}")

excluded_dirs = {'node_modules', 'dist', 'coverage', '.cache', '.system_generated'}

file_count = 0
with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as zipf:
    for root, dirs, files in os.walk(target_dir):
        # Prune excluded directories
        dirs[:] = [d for d in dirs if d not in excluded_dirs]
        
        for file in files:
            if file.endswith('.zip'):
                continue
            # Exclude all .env files and files starting with .env (e.g. .env, .env.local, .env.example)
            if file == '.env' or file.startswith('.env.'):
                continue
            # Exclude open-source license files
            if file.upper().startswith('LICENSE'):
                continue
                
            full_path = os.path.join(root, file)
            arcname = os.path.relpath(full_path, target_dir)
            zipf.write(full_path, arcname)
            file_count += 1

zip_size_mb = os.path.getsize(output_zip) / (1024 * 1024)
print(f"\nSUCCESS! Created {output_zip}")
print(f"Total archived files: {file_count}")
print(f"Archive Size: {zip_size_mb:.2f} MB")