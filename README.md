# KinerSystems — Landing Page (`kinersystems.com`)

Página estática minimalista («Próximamente / Coming Soon»), bilingüe (ES / EN), lista para publicarse en **GitHub Pages** y conectarse a `kinersystems.com` en **GoDaddy**.

## Vista previa local

```powershell
python -m http.server 4173 --directory "C:\dev\kinersystems" --bind 127.0.0.1
```

Abrir: `http://127.0.0.1:4173`

## Publicación en GitHub Pages

1. Inicializar repositorio local y crear repositorio público en GitHub (por ejemplo `dvilla26/kinersystems-web`):
   ```powershell
   git -C "C:\dev\kinersystems" init -b main
   git -C "C:\dev\kinersystems" add .
   git -C "C:\dev\kinersystems" commit -m "Landing inicial de KinerSystems"
   gh repo create dvilla26/kinersystems-web --public --source "C:\dev\kinersystems" --push
   ```
2. En GitHub, abrir **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → **Save**
   - **Custom domain:** `kinersystems.com` (ya coincide con el archivo `CNAME`) → **Save**

## Configuración DNS en GoDaddy

En GoDaddy → **Mis productos → kinersystems.com → DNS**:

1. Eliminar registros `A` existentes de `@` (como el de «Parked» de GoDaddy) si los hubiera.
2. Agregar los 4 registros `A` oficiales de GitHub Pages para el dominio raíz (`@`):

| Tipo | Nombre | Valor | TTL |
|------|--------|-------|-----|
| `A` | `@` | `185.199.108.153` | 600 s (o Predeterminado) |
| `A` | `@` | `185.199.109.153` | 600 s |
| `A` | `@` | `185.199.110.153` | 600 s |
| `A` | `@` | `185.199.111.153` | 600 s |

3. Configurar el subdominio `www` (editar si ya existe un `CNAME` para `www`):

| Tipo | Nombre | Valor | TTL |
|------|--------|-------|-----|
| `CNAME` | `www` | `dvilla26.github.io` | 600 s |

4. *(Opcional, IPv6)* Agregar los 4 registros `AAAA` para `@`:
   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`

5. Esperar propagación (usualmente 5–30 minutos) y activar **Enforce HTTPS** en **GitHub → Settings → Pages**.
