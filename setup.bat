npx -y create-vite@latest temp-app --template react
xcopy /E /H /Y temp-app\* .
rmdir /S /Q temp-app
mkdir src\assets
copy "C:\Users\thakk\.gemini\antigravity\brain\840884fe-d086-41b9-9e80-fa45420f700d\great_hall_light_bg_1774873851006.png" src\assets\great_hall.png
copy "C:\Users\thakk\.gemini\antigravity\brain\840884fe-d086-41b9-9e80-fa45420f700d\quidditch_pitch_bg_1774873868492.png" src\assets\quidditch.png
copy "C:\Users\thakk\.gemini\antigravity\brain\840884fe-d086-41b9-9e80-fa45420f700d\classrooms_bg_1774873886860.png" src\assets\classrooms.png
copy "C:\Users\thakk\.gemini\antigravity\brain\840884fe-d086-41b9-9e80-fa45420f700d\ministry_magic_bg_1774873904184.png" src\assets\ministry.png
npm install
npm install framer-motion lucide-react
del setup.bat
