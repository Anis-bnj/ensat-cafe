(() => {
  'use strict';
  const KEY = 'ensa-cafe-orders-v3';
  const $ = id => document.getElementById(id);
const pastry={"croissant": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48cGF0aCBkPSJNNyA2OVEzIDUyIDEyIDM4TDIwIDM1UTIxIDIxIDM2IDIxUTQ3IDkgNjMgMTlRODAgMTkgODIgMzVROTEgMzYgOTQgNTRMOTIgNzJRODkgNzYgODQgNjhMNzEgNTZMNjEgNTRRNTQgNTkgNDAgNTVMMjkgNTdRMjIgNTkgMTMgNzFROCA3NSA3IDY5WiIgZmlsbD0idXJsKCNicmVhZCkiIHN0cm9rZT0iI2I1NTMxYiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTkgNjRRMTggNDIgMjkgNTFMMzEgNTZRMjEgNTggMTIgNzBaTTQxIDU1TDM1IDI0TDQyIDQzUTQ5IDUwIDYwIDQ4TDYzIDIxTDYxIDU0UTU0IDU4IDQxIDU1TTY4IDU0UTc3IDUwIDgyIDMzTDgyIDQzUTkwIDUzIDkyIDcwTDc2IDU2WiIgZmlsbD0idXJsKCNicm93bikiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTIwIDM1UTE5IDQ0IDI5IDU2TTM1IDIyUTM1IDQwIDQxIDU1TTYzIDIwTDYxIDU0TTgyIDM1UTc4IDQ4IDcwIDU1TTEyIDQ5TDIwIDUzTTgyIDQ5TDg5IDQ2IiBmaWxsPSJub25lIiBzdHJva2U9IiNiNTUzMWIiIHN0cm9rZS13aWR0aD0iMi4zIi8+PHBhdGggZD0iTTQyIDI0UTUwIDIwIDU3IDI0TTI4IDMxTDMxIDI5TTY5IDI3TDczIDMxTTE0IDQzTDE2IDQxTTg1IDQwTDg3IDQzIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYzZDIiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==", "pain": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtOSA1MCA0NSkiPjxwYXRoIGQ9Ik0xMSAzNEwzMCAxOVEzNCAxNSA0MyAxN0w4NCAyMlE5MiAyNSA5MSA0NUw3NCA2OEwxNiA2M1oiIGZpbGw9InVybCgjYnJlYWQpIiBzdHJva2U9IiNiNTUzMWIiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik03MiA0MEw5MCAyOEw5MSA0Nkw3NCA2OEw2NCA2MloiIGZpbGw9InVybCgjYnJvd24pIiBzdHJva2U9IiNiNTUzMWIiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMSA2MlE0IDMyIDIxIDMxTDYxIDM1UTc2IDM1IDc0IDY4WiIgZmlsbD0idXJsKCNicmVhZCkiIHN0cm9rZT0iI2I1NTMxYiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTE1IDU3UTkgNDEgMjIgNDBMNTYgNDNRNjkgNDMgNjYgNjBaIiBmaWxsPSIjZmZmM2QyIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMiIvPjxlbGxpcHNlIGN4PSIyNCIgY3k9IjUxIiByeD0iNyIgcnk9IjYiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iNTYiIGN5PSI1NCIgcng9IjciIHJ5PSI2IiBmaWxsPSIjNjQzNTFkIi8+PHBhdGggZD0iTTMxIDIyTDc3IDI3TTI3IDI2TDY5IDMxIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYyYmMiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0zNyAxOUwyMiAzME01NCAyMEw0MSAzMk02OSAyMkw1NiAzMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYjU1MzFiIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+", "chnek": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZWxsaXBzZSBjeD0iNTAiIGN5PSI1MiIgcng9IjM5IiByeT0iMzAiIGZpbGw9IiNiNTUzMWIiLz48ZWxsaXBzZSBjeD0iNTAiIGN5PSI0NiIgcng9IjM5IiByeT0iMzAiIGZpbGw9InVybCgjYnJlYWQpIi8+PHBhdGggZD0iTTE4IDU2QzEwIDQxIDIzIDIxIDQ4IDIwQzg2IDE3IDk3IDU4IDY0IDY5QzM5IDc4IDE1IDU2IDI5IDQwQzQ1IDIxIDc3IDMzIDcyIDQ5QzY3IDY1IDM1IDYwIDQyIDQ1UTQ4IDM3IDU2IDQ1IiBmaWxsPSJub25lIiBzdHJva2U9IiNiNTUzMWIiIHN0cm9rZS13aWR0aD0iNSIvPjxwYXRoIGQ9Ik0yNyAzMUM0NSAxNCA4NSAyNCA4MiA0N00zMyA0N1E0MCAzMSA1OCAzN00yNSA2MVEzOCA3MyA1NSA3MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmM2QyIiBzdHJva2Utd2lkdGg9IjMiLz48ZWxsaXBzZSBjeD0iMTkiIGN5PSI0MCIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iMzciIGN5PSIyMyIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iNjciIGN5PSIyOCIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iNjgiIGN5PSI1MyIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iMzUiIGN5PSI1NiIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iNDgiIGN5PSI0NCIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iNTYiIGN5PSI3MSIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48ZWxsaXBzZSBjeD0iODEiIGN5PSI2MiIgcng9IjMuOCIgcnk9IjMiIGZpbGw9IiM2NDM1MWQiLz48L3N2Zz4=", "chausson": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTIgNTAgNDUpIj48cGF0aCBkPSJNOCA2MVE3IDIyIDQ3IDE3UTg0IDE0IDkzIDYxUTUyIDc1IDggNjEiIGZpbGw9InVybCgjYnJlYWQpIiBzdHJva2U9IiNiNTUzMWIiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik05IDU2UTQ4IDY5IDkyIDU2TDkzIDYzUTQ3IDc4IDggNjNaIiBmaWxsPSJ1cmwoI2Jyb3duKSIgc3Ryb2tlPSIjYjU1MzFiIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMjYgNDVRMjggMzIgMzggMjdNNDQgNDhRNDQgMzIgNTIgMjRNNjIgNDZRNjMgMzMgNjggMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2I1NTMxYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZD0iTTIxIDQ0UTI1IDMzIDI4IDMyTTM4IDQ2TDQyIDMyTTU2IDQ2TDU5IDM1IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYzZDIiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0xNiA1NC40bDIgNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkYjcwIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMjMgNTYuMWwyIDYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZGI3MCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTMwIDU3LjRsMiA2IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmRiNzAiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zNyA1OC4zbDIgNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkYjcwIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNNDQgNTguOWwyIDYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZGI3MCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTUxIDU5LjBsMiA2IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmRiNzAiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik01OCA1OC43bDIgNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkYjcwIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNNjUgNTguMWwyIDYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZGI3MCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTcyIDU3LjFsMiA2IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmRiNzAiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik03OSA1NS42bDIgNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkYjcwIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNODYgNTMuOGwyIDYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZGI3MCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==", "sandwich": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTAgNTAgNDUpIj48cGF0aCBkPSJNOSA1MVExIDY5IDI3IDczSDc4UTk0IDczIDkyIDUxWiIgZmlsbD0idXJsKCNicmVhZCkiIHN0cm9rZT0iI2I1NTMxYiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTEwIDUxTDg5IDQ0TDkyIDUzTDY3IDY2TDQxIDU0TDI0IDYyWiIgZmlsbD0iI2ZmY2YzZSIgc3Ryb2tlPSIjY2Y4MDFhIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNNyA0MlExNCA2MSAzNiA0OVE1NiA2MSA3MSA1MFE4NSA1NCA5NCAzOFoiIGZpbGw9IiNkZjc2NmEiIHN0cm9rZT0iI2FlNDEzZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTUgNDFRNyAxNCA0MyAxNEg2OVE5MCAxNSA5NSAzN1E2NCA0NiA1IDQxWiIgZmlsbD0idXJsKCNicmVhZCkiIHN0cm9rZT0iI2I1NTMxYiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTIzIDMxTDMxIDIwTTQzIDMxTDUxIDE5TTYzIDMwTDcwIDIwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYzZDIiIHN0cm9rZS13aWR0aD0iNCIvPjxwYXRoIGQ9Ik0xNyAzNFE0OCAzOCA4MyAzMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWZhNTNjIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+", "chocolat": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48cGF0aCBkPSJNMTIgMzZMODYgMzBMODUgNjRMMTQgNzZaIiBmaWxsPSIjNTUyODFmIiBzdHJva2U9IiM2NDM1MWQiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMyA0Nkw4NSAzNlY0NEwxMyA1NFpNMTQgNjFMODUgNTFWNTZMMTQgNjhaIiBmaWxsPSIjZjBiODkyIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMiAzM0w4NiAyOEw4NiAzN1E3NSAzNyA3MSA0M1E2NiA1MyA2MyA0MUw0NCA0NFE0MyA2MiAzNiA0NkwxMiA0OVoiIGZpbGw9IiM2MzM1MjQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTEyIDMzUTM4IDExIDYyIDE0TDg2IDI5TDEzIDQwWiIgZmlsbD0iIzk5NTQzNyIgc3Ryb2tlPSIjNjMzNTI0IiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMjUgMjlRMTUgMjQgMjggMTlRMjQgMTUgMzQgMTRMMzkgN1E1NSAxNiA0OCAyMFE2MSAyNyA0MyAzMFoiIGZpbGw9IiNmZmYzZDIiIHN0cm9rZT0iI2Y1Y2U5YiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTQ3IDI1TDYwIDVMNzQgMTBMNjEgMjdaIiBmaWxsPSIjNTUyODFmIiBzdHJva2U9IiM2NDM1MWQiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik01NCAxN0w2NSAyME01OSAxMkw2OSAxNU02NiAxMEw1NiAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTk1NDM3IiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=", "fraise": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48cGF0aCBkPSJNMTIgMzZMODYgMzBMODUgNjRMMTQgNzZaIiBmaWxsPSIjZWRiMjY4IiBzdHJva2U9IiM2NDM1MWQiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMyA0Nkw4NSAzNlY0NEwxMyA1NFpNMTQgNjFMODUgNTFWNTZMMTQgNjhaIiBmaWxsPSIjZmZmMmNjIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMiAzM0w4NiAyOEw4NiAzN1E3NSAzNyA3MSA0M1E2NiA1MyA2MyA0MUw0NCA0NFE0MyA2MiAzNiA0NkwxMiA0OVoiIGZpbGw9IiNlNTQ4NjIiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTEyIDMzUTM4IDExIDYyIDE0TDg2IDI5TDEzIDQwWiIgZmlsbD0iI2ZiNzI4MiIgc3Ryb2tlPSIjZTU0ODYyIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMjUgMjlRMTUgMjQgMjggMTlRMjQgMTUgMzQgMTRMMzkgN1E1NSAxNiA0OCAyMFE2MSAyNyA0MyAzMFoiIGZpbGw9IiNmZmYzZDIiIHN0cm9rZT0iI2Y1Y2U5YiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTQ4IDE3UTUyIDcgNjYgMTNRNzYgMTggNTQgMzFRNDYgMjcgNDggMTciIGZpbGw9IiNlOTMwNDAiIHN0cm9rZT0iI2I3MmMzMSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTU0IDE1TDQ3IDhMNTcgMTFMNjYgNkw2MiAxNFoiIGZpbGw9IiM0MzgxNGQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTUzIDIwaDFtNi0yaDFtLTYgNmgxIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYzZDIiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==", "caramel": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48cGF0aCBkPSJNMTIgMzZMODYgMzBMODUgNjRMMTQgNzZaIiBmaWxsPSIjYzI4MzQyIiBzdHJva2U9IiM2NDM1MWQiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMyA0Nkw4NSAzNlY0NEwxMyA1NFpNMTQgNjFMODUgNTFWNTZMMTQgNjhaIiBmaWxsPSIjZmZmMmM4IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0xMiAzM0w4NiAyOEw4NiAzN1E3NSAzNyA3MSA0M1E2NiA1MyA2MyA0MUw0NCA0NFE0MyA2MiAzNiA0NkwxMiA0OVoiIGZpbGw9IiNjNDcxMjAiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTEyIDMzUTM4IDExIDYyIDE0TDg2IDI5TDEzIDQwWiIgZmlsbD0iI2Y1YTkzNiIgc3Ryb2tlPSIjYzQ3MTIwIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMjUgMjlRMTUgMjQgMjggMTlRMjQgMTUgMzQgMTRMMzkgN1E1NSAxNiA0OCAyMFE2MSAyNyA0MyAzMFoiIGZpbGw9IiNmZmYzZDIiIHN0cm9rZT0iI2Y1Y2U5YiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTI1IDIyUTM0IDIwIDQ3IDI1TTMwIDE2TDQ4IDE5TTUzIDI2TDY0IDE5TTYyIDI3TDcxIDIzIiBmaWxsPSJub25lIiBzdHJva2U9IiNjNDcxMjAiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==", "cafe": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZWxsaXBzZSBjeD0iNDgiIGN5PSI3MCIgcng9IjQzIiByeT0iOSIgZmlsbD0iIzhmYjRlOCIvPjxlbGxpcHNlIGN4PSI0OCIgY3k9IjY3IiByeD0iNDMiIHJ5PSI4IiBmaWxsPSIjZjhmY2ZmIi8+PHBhdGggZD0iTTM3IDIwUTQyIDE2IDM4IDEyVDM5IDRNNTEgMjFRNTcgMTcgNTIgMTNUNTMgNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODlhN2M1IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNNzMgMzVDMTAxIDIxIDkyIDYxIDcyIDU1IiBmaWxsPSJub25lIiBzdHJva2U9IiM1NzhhZDkiIHN0cm9rZS13aWR0aD0iOCIvPjxwYXRoIGQ9Ik03MyAzNEMxMDEgMjEgOTIgNjEgNzIgNTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2VlZjZmZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZD0iTTE0IDMwUTE2IDY2IDM2IDY4SDU3UTc1IDY1IDc4IDMwWiIgZmlsbD0idXJsKCNjdXApIiBzdHJva2U9IiM2Njk2ZDMiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0yMiA0N1E0NyA1NSA3MiA0Nkw2NCA2MVE0NyA2OCAzMCA2MVoiIGZpbGw9InVybCgjYmx1ZSkiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PGVsbGlwc2UgY3g9IjQ2IiBjeT0iMzAiIHJ4PSIzMiIgcnk9IjkiIGZpbGw9IiNmZmYiLz48ZWxsaXBzZSBjeD0iNDYiIGN5PSIzMSIgcng9IjI4IiByeT0iNiIgZmlsbD0iIzY0MzUxZCIvPjxwYXRoIGQ9Ik0zNyAzMlEzMiAyOCA0MSAyOEw0NiAzMFE1NyAyNiA1NSAzMUw0NiAzNFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y4ZGViNyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+", "the": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJicmVhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZGY4NSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkODEyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJicm93biIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VkOWQzMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3M2ExNiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjdXAiIHgxPSIwIiB5MT0iMCIgeDI9Ii4yMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYmRiZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmx1ZSIgeDE9IjAiIHkxPSIwIiB4Mj0iLjIyIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzMzODhmYyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE3NDBhZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxlbGxpcHNlIGN4PSI1MCIgY3k9Ijc1IiByeD0iMzciIHJ5PSI1IiBmaWxsPSIjMjY0ZTg5MjAiLz48ZWxsaXBzZSBjeD0iNDgiIGN5PSI3MCIgcng9IjQzIiByeT0iOSIgZmlsbD0iIzhmYjRlOCIvPjxlbGxpcHNlIGN4PSI0OCIgY3k9IjY3IiByeD0iNDMiIHJ5PSI4IiBmaWxsPSIjZjhmY2ZmIi8+PHBhdGggZD0iTTM3IDIwUTQyIDE2IDM4IDEyVDM5IDRNNTEgMjFRNTcgMTcgNTIgMTNUNTMgNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODlhN2M1IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMjAgMjdMMjYgNjZRNDYgNzMgNjUgNjZMNzIgMjdaIiBmaWxsPSJ1cmwoI2N1cCkiIHN0cm9rZT0iIzY2OTZkMyIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTIzIDMzTDI4IDYzUTQ0IDcxIDYzIDYzTDY5IDMzWiIgZmlsbD0iI2NlODIyNCIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjIiLz48ZWxsaXBzZSBjeD0iNDYiIGN5PSIzMCIgcng9IjI2IiByeT0iOSIgZmlsbD0iI2ZmZiIvPjxlbGxpcHNlIGN4PSI0NiIgY3k9IjMxIiByeD0iMjMiIHJ5PSI2IiBmaWxsPSIjZTlhODM5Ii8+PHBhdGggZD0iTTQ4IDMxUTE4IDI2IDI0IDEyUTQxIDkgNDggMzFRNDcgOCA3MCAxMlE3MCAyOCA0OCAzMSIgZmlsbD0iIzMwOTQ1YiIgc3Ryb2tlPSIjMTc3NTRhIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMzAgMTZMNDcgMzBMNjIgMTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk5ZDQ3NCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTMxIDQwTDMyIDU3IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmQ4OTAiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg=="};
  const snacks='Viennoiseries', cake='Gâteaux', hot='Boissons';
  const sugar=['Sans sucre','Avec sucre'];
  const menu=[
    {id:'pain',name:'Petit pain',cat:snacks,price:3,desc:'Feuilleté au chocolat'},
    {id:'croissant',name:'Croissant',cat:snacks,price:3,desc:'Nature, doré au four'},
    {id:'chnek',name:'Chnek',cat:snacks,price:3,desc:'Brioche roulée aux raisins'},
    {id:'chausson',name:'Chausson',cat:snacks,price:3,desc:'Fourré aux pommes'},
    {id:'sandwich',name:'Sandwich',cat:'Sandwichs',price:7,desc:'Kacher et fromage',options:['Sans œuf','Avec œuf']},
    {id:'the',name:'Thé à la menthe',cat:hot,price:2,desc:'Thé vert et menthe',options:sugar},
    {id:'cafe',name:'Café',cat:hot,price:2,desc:'Café noir',options:sugar},
    {id:'chocolat',name:'Gâteau au chocolat',cat:cake,price:7,desc:'Une part'},
    {id:'fraise',name:'Gâteau à la fraise',cat:cake,price:7,desc:'Une part'},
    {id:'caramel',name:'Gâteau au caramel',cat:cake,price:7,desc:'Une part'}
  ];
  const choices=new Map();
  const priceOf=(item,option)=>item.price+(item.id==='sandwich'&&option==='Avec œuf'?2:0);
  const past={c1:['Café espresso',8],c2:['Thé à la menthe',7],c3:['Jus d’orange',14],s1:['Sandwich poulet',25],s2:['Panini fromage',22],s3:['Tacos mixte',35],s4:['Pizza individuelle',30],d1:['Croissant',8],d2:['Cookie chocolat',10]};
  const nameOf=row=>esc(row.name||product(row.id)?.name||past[row.id]?.[0]||'Article');
  const unit=row=>row.unit??(product(row.id)?priceOf(product(row.id),row.option):past[row.id]?.[1]||0);
  const optionOf=row=>row.option&&row.option!=='Normal'?' · '+esc(row.option):'';
  const summary=o=>'<div class="ticket-rows">'+o.items.map(r=>'<span>'+r.qty+' × '+nameOf(r)+optionOf(r)+'</span>').join('')+'</div>';
  const statuses = {new:'Reçue', progress:'En préparation', ready:'Prête à retirer', done:'Remise'};
  const statusAfter = {new:'progress', progress:'ready', ready:'done'};
  const product = id => menu.find(item => item.id === id);
  const money = n => n + ' DH';
  const ticket = n => 'E' + String(n).padStart(4,'0');
  const esc = str => String(str).replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const total = items => items.reduce((sum, line) => sum + unit(line) * line.qty, 0);
  const stamp = ms => new Date(ms).toLocaleString('fr-FR', {
    timeZone:'Africa/Casablanca',day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'
  });
  const empty = () => ({series:1, next:1, orders:[]});
  const active = order => order.status !== 'done';
  const waiting = () => state.orders.filter(o => o.status === 'new' || o.status === 'progress').length;

  let persistent = true;
  let state = load();
  let cart = [], category = 'Tout', view = 'student', lookup = '';
  let historyLimit = 20, shownTickets = 8;
  let repeated = new Set();

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      if (data && Array.isArray(data.orders) && Number.isSafeInteger(data.series) &&
          data.series > 0 && Number.isSafeInteger(data.next) && data.next > 0) return data;
      // Keep existing tickets from the earlier version with their original codes.
      const old = JSON.parse(localStorage.getItem('ensa-cafe-demo-v1'));
      if (old && Array.isArray(old.orders)) {
        const data = empty();
        data.orders = old.orders.map(o => ({
          ...o, series:0, id:'previous-' + o.code,
          name:o.name === 'Commande test' ? 'Étudiant' : o.name,
          mine:old.mine?.includes(o.code) ?? true
        }));
        return data;
      }
    } catch { persistent = false; }
    return empty();
  }

  function save() {
    if (!persistent) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { persistent = false; }
  }
  function notify(text) {
    $('toast').textContent = text + (persistent ? '' : ' · Sauvegarde locale indisponible');
    $('toast').classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => $('toast').classList.remove('show'), 3200);
  }

  // Serialize updates from different tabs when the browser supports Web Locks.
  function update(change) {
    function commit() {
      if (persistent) state = load();
      const msg = change();
      if (!msg) return;
      save();
      renderAll();
      notify(msg);
    }
    try {
      if(navigator.locks){
        let running=false;
        return navigator.locks.request(KEY,()=>{running=true;return commit()}).catch(e=>{if(!running)return commit();throw e});
      }
    }catch{}
    return commit();
  }

  function renderCategories() {
    $('categories').innerHTML = ['Tout',snacks,'Sandwichs',cake,hot].map(cat =>
      `<button type="button" class="chip ${cat===category?'active':''}" data-cat="${cat}"
        aria-pressed="${cat===category}">${cat}</button>`
    ).join('');
    $('categories').onclick = e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      category = btn.dataset.cat;
      for (const el of $('categories').children) {
        el.classList.toggle('active',el === btn);
        el.setAttribute('aria-pressed',String(el === btn));
      }
      renderProducts();
    };
  }
  function renderProducts() {
    const products=menu.filter(x=>category==='Tout'||x.cat===category);
    $('productCount').textContent=products.length+(products.length>1?' produits':' produit');
    $('products').innerHTML=products.map(m=>{
      const choice=choices.get(m.id)||m.options?.[0]||'';
      const opts=m.options?`<div class="option-row" role="group" aria-label="Personnaliser · ${m.name}">${m.options.map((o,i)=>`<button type="button" data-option="${i}" aria-pressed="${choice===o}">${o}</button>`).join('')}</div>`:'';
      return `<article class="product" data-key="${m.id}">
        <button type="button" class="pick-food" data-pick="${m.id}" aria-pressed="false">
          <span class="art" aria-hidden="true"><img alt="" src="${pastry[m.id]}"></span>
          <span class="item-title">${m.name}</span><span class="desc">${m.desc}</span>
          <span class="pick-mark"><svg class="ico i-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg></span>
        </button>
        ${opts}
        <div class="prodfoot"><span aria-live="polite" class="price">${money(priceOf(m,choice))}</span>
          <button class="primary" aria-label="Ajouter ${m.name}" data-add="${m.id}" type="button">+ Ajouter</button>
        </div>
      </article>`;
    }).join('');
  }
  $('products').onclick = e => {
    const opt=e.target.closest('[data-option]');
    if(opt){
      const card=opt.closest('.product'),item=product(card.dataset.key);
      const selected=item.options[+opt.dataset.option];
      choices.set(item.id,selected);
      card.querySelectorAll('[data-option]').forEach(b=>b.setAttribute('aria-pressed',String(b===opt)));
      card.querySelector('.price').textContent=money(priceOf(item,selected));
      card.dispatchEvent(new Event('change',{bubbles:true}));
      return;
    }
    const btn=e.target.closest('[data-add]');
    if(!btn)return;
    const id=btn.dataset.add,item=product(id),option=choices.get(id)||item.options?.[0]||'';
    const line=cart.find(row=>row.id===id&&row.option===option);
    if(line)line.qty++;
    else cart.push({id,option,qty:1,unit:priceOf(item,option),name:item.name});
    renderCart();
    notify(item.name+(option?' · '+option:'')+' ajouté au panier');
  };

  function renderCart() {
    const count = cart.reduce((sum,row) => sum + row.qty,0);
    $('bag-count').textContent = count;
    $('bag-link').setAttribute('aria-label','Voir le panier, ' + count + ' article' + (count>1?'s':''));
    $('bag-link').hidden = view !== 'student';
    const nickname = $('nickname')?.value || '';
    if (!cart.length) {
      $('cart').innerHTML = '<div class="empty"><span class="emoji">🧺</span>Votre panier est vide.</div>';
      $('checkout').innerHTML = '';
      return;
    }
    $('cart').innerHTML = cart.map((line,i) => `
      <div class="cartrow" data-key="${line.id}-${esc(line.option)}">
        <div class="cartname"><strong>${nameOf(line)}</strong>
          <small>${line.option?esc(line.option)+" · ":""}${money(unit(line)*line.qty)}</small>
        </div>
        <div class="qty"><button data-dec="${i}" aria-label="Diminuer la quantité" type="button">−</button>
          <b>${line.qty}</b><button data-inc="${i}" aria-label="Augmenter la quantité" type="button">+</button>
        </div>
        <button class="secondary circle danger" data-remove="${i}" aria-label="Supprimer l’article" type="button">×</button>
      </div>`).join('');
    $('checkout').innerHTML = `
      <div class="total"><span>Total</span><span>${money(total(cart))}</span></div>
      <label class="field">Prénom (facultatif)<input id="nickname" maxlength="30" autocomplete="off"></label>
      <div class="tip">Attente estimée · <b>${(waiting()+1)*4} min</b></div>
      <button id="confirmOrder" class="primary" style="width:100%;margin-top:14px" type="button">Confirmer ma commande</button>`;
    $('nickname').value = nickname;
    $('confirmOrder').onclick = confirmOrder;
  }
  $('cart').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const {inc,dec,remove} = b.dataset;
    const i = Number(inc ?? dec ?? remove);
    if (remove != null) cart.splice(i,1);
    else if (inc != null) cart[i].qty++;
    else if (--cart[i].qty === 0) cart.splice(i,1);
    renderCart();
  };
  async function confirmOrder() {
    if (!cart.length || $('confirmOrder').disabled) return;
    $('confirmOrder').disabled = true;
    await update(() => {
      if (!cart.length) return;
      const name = $('nickname')?.value.trim().slice(0,30) || 'Étudiant';
      const code = ticket(state.next++);
      const series = state.series;
      // Stable internal ID remains unique even after a reset of the visible number.
      const order = {id:series+'-'+code,series,code,name,items:cart,total:total(cart),
        intakeEpoch:state.statsEpoch||0,mine:true,status:'new',created:Date.now(),estimate:(waiting()+1)*4};
      state.orders.unshift(order);
      cart = [];
      lookup = $('trackCode').value = '';
      shownTickets = 8;
      return 'Commande ' + code + ' confirmée';
    });
    $('tracking').scrollIntoView({behavior:'smooth',block:'nearest'});
  }

  function badge(status) {
    return `<span class="status s-${status}">${statuses[status]}</span>`;
  }
  function seriesTag(order) {
    return repeated.has(order.code) ? ` <span class="series">Série ${order.series}</span>` : '';
  }
  function renderTracking() {
    const list = state.orders.filter(o => lookup ? o.code === lookup : o.mine);
    const tickets = lookup ? list : list.filter((o,i)=>i<shownTickets || active(o));
    const result = tickets.map(o => `
      <article class="tracking" data-key="${esc(o.id)}">
        <div class="tracktop"><span class="code-small">${esc(o.code)}${seriesTag(o)}</span>${badge(o.status)}</div>
        <div class="muted" style="margin-top:6px">${esc(o.name)} · ${money(o.total)} · ${stamp(o.created)}</div>
        ${summary(o)}<div class="trackbar"><span style="width:${({new:25,progress:55,ready:85,done:100})[o.status]}%"></span></div>
        <div class="muted">${o.status === 'ready' ? 'Présentez ce ticket au comptoir.' :
          o.status === 'done' ? 'Commande retirée.' : 'Attente estimée à la commande · ' + o.estimate + ' min'}</div>
      </article>`).join('');
    $('tracking').innerHTML = result || '<div class="empty">'+(lookup?'Ticket introuvable.':'Aucun ticket.')+'</div>';
    if (lookup || tickets.length < list.length) {
      const more = document.createElement('button');
      more.className = 'secondary';
      more.textContent = lookup ? 'Mes tickets' : 'Voir plus';
      more.onclick = () => {
        if (lookup) lookup = $('trackCode').value = '';
        else shownTickets += 20;
        renderTracking();
      };
      $('tracking').append(more);
    }
  }

  const zone='Africa/Casablanca';
  const dayFmt=new Intl.DateTimeFormat('fr-FR',{timeZone:zone,day:'2-digit',month:'2-digit',year:'numeric'});
  const dayKey=ms=>dayFmt.format(ms);
  const clock=ms=>new Date(ms).toLocaleTimeString('fr-FR',{timeZone:zone,hour:'2-digit',minute:'2-digit'});
  function daily(data,now){
    const day=dayKey(now),epoch=data.statsEpoch||0;
    const incoming=data.orders.filter(o=>dayKey(o.created)===day&&(o.intakeEpoch||0)===epoch);
    const served=data.orders.filter(o=>o.status==='done'&&dayKey(o.collected||o.created)===day&&(o.saleEpoch||0)===epoch);
    return {day,received:incoming.length,items:incoming.reduce((n,o)=>n+o.items.reduce((t,r)=>t+r.qty,0),0),served:served.length,revenue:served.reduce((n,o)=>n+o.total,0)};
  }
  function clearDaily(data,now){
    data.statsEpoch=(data.statsEpoch||0)+1;
    data.lastReset=now;
  }
  let statsDay='';
  function renderDaily(){
    const s=daily(state,Date.now());statsDay=s.day;
    $('today').textContent=s.day+(state.lastReset&&dayKey(state.lastReset)===s.day?' · Depuis la remise à zéro de '+clock(state.lastReset):' · Depuis minuit');
    $('stats').innerHTML=[['Commandes reçues',s.received],['Articles commandés',s.items],['Commandes remises',s.served],['Ventes au retrait',money(s.revenue)]].map(([label,n])=>`<div class="stat"><span class="muted">${label}</span><b>${n}</b></div>`).join('');
  }
  const resetStats=$('statsDialog');
  $('resetStats').onclick=()=>{resetStats.returnValue='cancel';resetStats.showModal()};
  resetStats.addEventListener('close',()=>{
    if(resetStats.returnValue==='reset')update(()=>{
      clearDaily(state,Date.now());
      return 'Statistiques du jour réinitialisées';
    });
  });
  function rollover(){if(dayKey(Date.now())!==statsDay)renderDaily()}
  setInterval(rollover,15000);
  document.addEventListener('visibilitychange',rollover);
  window.addEventListener('focus',rollover);

  function renderStaff() {
    $('nextCode').textContent = ticket(state.next);
    const counts = {new:0,progress:0,ready:0,done:0};
    for (const order of state.orders) counts[order.status]++;
    renderDaily();
    $('activeCounts').textContent=counts.new+' à préparer · '+counts.progress+' en préparation · '+counts.ready+' à retirer';
    const open = state.orders.filter(active).reverse();
    $('orders').innerHTML = open.map(o => `
      <article class="order" data-key="${esc(o.id)}">
        <div class="orderhead"><b>${esc(o.code)}${seriesTag(o)}</b>${badge(o.status)}</div>
        <div class="muted">${esc(o.name)} · ${stamp(o.created)}</div>
        <div style="margin-top:15px">${o.items.map(row=>`
          <div class="line"><span><b>${row.qty}×</b> ${nameOf(row)}
            <span class="muted">${optionOf(row)}</span></span>
            <span>${money(unit(row)*row.qty)}</span>
          </div>`).join('')}
        </div>
        <div class="total"><span>Total</span><span>${money(o.total)}</span></div>
        <div class="actions"><button class="primary" type="button" data-next="${esc(o.id)}" data-status="${o.status}">
          ${o.status==='new'?'Démarrer la préparation':o.status==='progress'?'Marquer prête':'Confirmer le retrait'}
        </button></div>
      </article>`).join('') || '<div class="empty" style="grid-column:1/-1">Aucune commande en cours.</div>';
    const done = state.orders.filter(o=>!active(o)).sort((a,b)=>(b.collected||b.created)-(a.collected||a.created));
    $('history').innerHTML = done.slice(0,historyLimit).map(o => `
      <details><summary><strong>${money(o.total)}</strong><b>${esc(o.code)}</b>${seriesTag(o)} · ${esc(o.name)} · ${stamp(o.collected||o.created)}</summary>${summary(o)}</details>`).join('') || '<div class="empty">Aucun retrait.</div>';
    if (done.length > historyLimit) {
      const more = document.createElement('button');
      more.className = 'secondary';
      more.textContent = 'Voir plus';
      more.onclick = () => { historyLimit += 30; renderStaff(); };
      $('history').append(more);
    }
  }
  let collecting=null;
  const sameCode=o=>state.orders.some(x=>x.id!==o.id&&x.code===o.code&&active(x));
  const pickup=$('collect');
  $('orders').onclick=e=>{
    const button=e.target.closest('[data-next]');if(!button)return;
    const {next,status}=button.dataset;
    if(status==='ready'){
      const o=state.orders.find(x=>x.id===next);if(!o)return;
      collecting=o.id;
      $('collectForm').reset();$('collectProblem').textContent='';
      $('collectSeries').hidden=!sameCode(o);
      $('seriesInput').required=sameCode(o);
      pickup.showModal();$('codeInput').focus();return;
    }
    update(()=>{
      const o=state.orders.find(x=>x.id===next);
      if(!o||o.status!==status)return 'Commande déjà mise à jour';
      o.status=statusAfter[status];
      return o.code+' · '+statuses[o.status];
    });
  };
  $('cancelCollect').onclick=()=>pickup.close();
  $('collectForm').onsubmit=e=>{
    e.preventDefault();
    const id=collecting;
    update(()=>{
      if(!pickup.open||collecting!==id)return;
      const o=state.orders.find(x=>x.id===id);
      if(!o||o.status!=='ready'){pickup.close();return 'Commande déjà mise à jour'}
      if($('codeInput').value.trim().toUpperCase()!==o.code){
        $('collectProblem').textContent='Numéro incorrect. Vérifiez le ticket présenté.';
        $('codeInput').select();return;
      }
      if(sameCode(o)&&$('seriesInput').value.trim()!==String(o.series)){
        $('collectSeries').hidden=false;
        $('collectProblem').textContent='Vérifiez le numéro de série indiqué sur le ticket.';
        $('seriesInput').focus();return;
      }
      o.status='done';o.collected=Date.now();o.saleEpoch=state.statsEpoch||0;
      pickup.close();return o.code+' · Commande remise';
    });
  };

  function renderAll() {
    const codes = new Set();
    repeated = new Set();
    for (const o of state.orders) {
      if (codes.has(o.code)) repeated.add(o.code);
      codes.add(o.code);
    }
    renderCart();
    renderTracking();
    renderStaff();
    const n = waiting();
    $('waitingPill').textContent = n ? n+' commande'+(n>1?'s':'')+' en file' : 'File vide';
  }
  function chooseView(which) {
    if (which !== view) window.scrollTo(0,0);
    view = which;
    const student = view === 'student';
    $('studentView').classList.toggle('hide', !student);
    $('staffView').classList.toggle('hide', student);
    $('btnStudent').classList.toggle('active',student);
    $('btnStaff').classList.toggle('active',!student);
    $('btnStudent').setAttribute('aria-pressed',String(student));
    $('btnStaff').setAttribute('aria-pressed',String(!student));
    renderAll();
  }
  $('btnStudent').onclick = () => chooseView('student');
  $('btnStaff').onclick = () => chooseView('staff');
  $('refreshTickets').onclick = () => {
    if (persistent) state = load();
    lookup = $('trackCode').value = '';
    renderAll();
    notify('Tickets actualisés');
  };
  $('trackBtn').onclick = () => {
    lookup = $('trackCode').value.trim().toUpperCase();
    if (/^E?[0-9]+$/.test(lookup)) lookup = ticket(Number(lookup.replace(/^E/,'')));
    $('trackCode').value = lookup;
    renderTracking();
  };
  $('trackCode').onkeydown = e => { if (e.key === 'Enter') $('trackBtn').click(); };
  $('bag-link').onclick = () => {
    $('basket').focus({preventScroll:true});
    $('basket').scrollIntoView({behavior:'smooth',block:'start'});
  };
  $('back-menu').onclick = () => $('categories').scrollIntoView({behavior:'smooth',block:'start'});

  const dialog = $('resetDialog');
  $('resetCounter').onclick = () => {
    dialog.returnValue = 'cancel';
    dialog.showModal();
  };
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'reset') return;
    update(() => {
      if (state.next > 1) state.series++;
      state.next = 1;
      lookup = $('trackCode').value = '';
      return 'Compteur réinitialisé · Prochain ticket E0001';
    });
  });
  window.addEventListener('storage', e => {
    if (persistent && e.key === KEY) { state = load(); renderAll(); }
  });
  renderCategories();
  renderProducts();
  chooseView('student');
  window.Motion?.start();
})();

