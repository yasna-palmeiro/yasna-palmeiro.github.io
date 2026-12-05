# Sitio web de Yasna Palmeiro Silva — www.ypalmeiro.org

Sitio académico bilingüe (inglés en `/`, español en `/es/`) construido con **Jekyll**,
que GitHub Pages compila automáticamente en uno o dos minutos después de cada cambio.

## Dónde está cada cosa

| Quiero cambiar…                         | Archivo                     |
|-----------------------------------------|-----------------------------|
| Publicaciones                           | `_data/publications.yml`    |
| Charlas y presentaciones                | `_data/talks.yml`           |
| Proyectos y consultorías                | `_data/projects.yml`        |
| Videos y divulgación                    | `_data/media.yml`           |
| Apariciones en prensa                   | `_data/press.yml`           |
| Bio, cargos, formación, premios, redes  | `_data/profile.yml`         |
| Textos del menú, títulos y botones      | `_data/i18n.yml`            |
| CV en PDF                               | `assets/cv.pdf`             |
| Foto                                    | `assets/img/portrait.jpg`   |

Las demás carpetas (`_layouts`, `_includes`, `es/`, `assets/css`, `assets/js`) son la
estructura del sitio y no hace falta tocarlas para actualizar contenido.

## Cómo actualizar

**Opción 1: editar en github.com.** Abre el archivo de `_data/`, pulsa el lápiz, copia un
bloque que empiece con `- year:`, pégalo arriba de todo, cambia los datos y pulsa
*Commit changes*.

**Opción 2: subir archivos que te prepare Claude.** Los archivos vienen siempre dentro de
su carpeta (por ejemplo `_data/talks.yml`). En la página principal del repositorio usa
*Add file → Upload files* y **arrastra la carpeta `_data` completa**, no el archivo suelto.
Así GitHub la deja en su lugar y reemplaza el archivo correcto.

## Reglas del formato YAML

- La sangría es con **espacios**, nunca con tabuladores. Respeta la del bloque que copias.
- Si un texto contiene `: ` (dos puntos y espacio) o empieza con comillas, ponlo entre
  comillas simples: `title: 'Calor y salud: evidencia para la acción'`.
- Un texto en dos idiomas se escribe así:

  ```yaml
  title:
    en: Extreme heat and health
    es: Calor extremo y salud
  ```

- Si después de un cambio el sitio no se actualiza, revisa la pestaña **Actions** del
  repositorio: un error de formato aparece ahí en rojo con el número de línea.
