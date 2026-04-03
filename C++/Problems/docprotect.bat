@ECHO OFF
TITLE Password Protected Folder
CLS
:PASSWORD
ECHO Enter the password:
SET /P "password="
IF NOT "%password%"=="Documents" GOTO PASSWORD

:UNLOCK
ECHO Folder Unlocked
REM Add your folder path below
START explorer "C:\Users\saira\OneDrive\Desktop\Documents"
EXIT
