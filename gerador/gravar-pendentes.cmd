@echo off
rem Grava os roteiros pendentes do CineK com a voz aprovada (chamado pelo Agendador de Tarefas do Windows)
cd /d "%~dp0"
"C:\Program Files\nodejs\node.exe" gravar-pendentes.mjs
