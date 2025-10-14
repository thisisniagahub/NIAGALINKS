@echo off
echo ===============================================
echo    TESTING ALL NIAGALINKS ENDPOINTS
echo ===============================================
echo.

set BASE_URL=http://localhost:3000

echo Testing Main Pages...
echo ---------------------
curl -s -o nul -w "Homepage:           %%{http_code}\n" %BASE_URL%/
curl -s -o nul -w "Login:              %%{http_code}\n" %BASE_URL%/login
curl -s -o nul -w "Register:           %%{http_code}\n" %BASE_URL%/register  
curl -s -o nul -w "Admin:              %%{http_code}\n" %BASE_URL%/admin
curl -s -o nul -w "Templates:          %%{http_code}\n" %BASE_URL%/templates
curl -s -o nul -w "QR Studio:          %%{http_code}\n" %BASE_URL%/qr-studio

echo.
echo Testing API Endpoints...
echo ------------------------
curl -s -o nul -w "Health API:         %%{http_code}\n" %BASE_URL%/api/health
curl -s -o nul -w "Hello API:          %%{http_code}\n" %BASE_URL%/api/hello
curl -s -o nul -w "Current User:       %%{http_code}\n" %BASE_URL%/api/current
curl -s -o nul -w "Links API:          %%{http_code}\n" %BASE_URL%/api/links
curl -s -o nul -w "Categories:         %%{http_code}\n" %BASE_URL%/api/categories

echo.
echo ===============================================
echo    TEST COMPLETE
echo ===============================================
echo.
echo Note: 
echo - 200 = OK (Page loads)
echo - 307/302 = Redirect (Protected route)
echo - 401 = Auth required
echo - 404 = Not found
echo.
echo Server: %BASE_URL%
echo ===============================================
pause
