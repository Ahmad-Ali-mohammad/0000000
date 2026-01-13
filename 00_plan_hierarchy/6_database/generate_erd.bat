@echo off
REM Generate ERD image(s) from erd.puml using PlantUML Docker image
REM Usage: generate_erd.bat [png|svg]

SET FORMAT=png

















)  echo Generation failed. Ensure Docker is running and image plantuml/plantuml:latest is available.) ELSE (  echo Generated: %OUT%
nIF EXIST "%OUT%" (docker run --rm -v "%DIR%":/work -w /work plantuml/plantuml:latest plantuml -t%FORMAT% erd.pumlREM Requires Docker and plantuml/plantuml imageecho Generating ERD (%FORMAT%)...)  EXIT /B 1  ECHO ERROR: %PUML% not foundIF NOT EXIST "%PUML%" (SET OUT=%DIR%erd.%FORMAT%SET PUML=%DIR%erd.pumlSET DIR=%~dp0IF NOT "%~1"=="" SET FORMAT=%~1