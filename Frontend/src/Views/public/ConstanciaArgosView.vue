
<template>
  <div class="constancia-page">

    <!-- FONDO DECORATIVO -->
    <div class="background-decoration decoration-one"></div>
    <div class="background-decoration decoration-two"></div>

    <!-- HEADER -->
    <header class="page-header">
      <div class="header-container">

        <router-link to="/" class="back-link">
          <span class="back-icon">←</span>
          Regresar al inicio
        </router-link>

        <div class="brand">
          <div class="brand-logo">AR</div>

          <div class="brand-info">
            <strong>ARGOS</strong>
            <span>CONGRESO</span>
          </div>
        </div>

      </div>
    </header>


    <!-- CONTENIDO -->
    <main class="main-content">

      <!-- PRESENTACION -->
      <section class="hero-section">

        <div class="hero-badge">
          <span class="badge-dot"></span>
          INSTITUTO TECNOLÓGICO DE ENSENADA
        </div>

        <h1>
          Consulta tu
          <span>constancia</span>
        </h1>

        <p class="hero-description">
          Consulta el estado de tu constancia de participación
          del Congreso ARGOS.
        </p>

      </section>


      <!-- TARJETA PRINCIPAL -->
      <section class="consultation-card">

        <div class="card-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
            <circle cx="11.5" cy="14.5" r="2.5"/>
            <path d="m13.5 16.5 2 2"/>
          </svg>
        </div>

        <div class="card-heading">
          <h2>Consulta de documento</h2>

          <p>
            Ingresa tu folio de registro para consultar
            la disponibilidad de tu constancia.
          </p>
        </div>


        <!-- FORMULARIO -->
        <form @submit.prevent="consultarConstancia">

          <div class="form-group">

            <label for="folio">
              Folio de registro
            </label>

            <div
              class="input-wrapper"
              :class="{ 'input-error': errorInput }"
            >

              <span class="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2"/>
                  <path d="M7 8h.01M11 8h6M7 12h.01M11 12h6M7 16h.01M11 16h6"/>
                </svg>
              </span>

              <input
                id="folio"
                v-model="folio"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                placeholder="Ingresa tu folio"
                maxlength="20"
                :disabled="loading"
                @input="validarFolio"
              />

              <button
                v-if="folio"
                type="button"
                class="clear-input"
                aria-label="Limpiar folio"
                @click="limpiarConsulta"
              >
                ×
              </button>

            </div>

            <small class="input-help">
              Escribe el folio numérico que recibiste al registrarte.
            </small>

            <small v-if="errorInput" class="error-message">
              Ingresa un folio válido utilizando solamente números.
            </small>

          </div>


          <button
            type="submit"
            class="search-button"
            :disabled="loading || !folio.trim()"
          >

            <span v-if="loading" class="spinner"></span>

            <template v-else>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="7"/>
                <path d="m20 20-4-4"/>
              </svg>
            </template>

            {{ loading ? "Consultando..." : "Consultar constancia" }}

          </button>

        </form>


        <!-- RESULTADO: NO ENCONTRADO -->
        <div
          v-if="searched && !loading && resultType === 'not-found'"
          class="result-box result-error"
        >

          <div class="result-icon error-icon">
            !
          </div>

          <div class="result-content">
            <h3>No encontramos tu registro</h3>

            <p>
              Verifica que el folio ingresado sea correcto
              e intenta nuevamente.
            </p>
          </div>

        </div>


        <!-- RESULTADO: ERROR DE CONEXION -->
        <div
          v-if="searched && !loading && resultType === 'connection-error'"
          class="result-box result-error"
        >

          <div class="result-icon error-icon">
            !
          </div>

          <div class="result-content">
            <h3>No fue posible realizar la consulta</h3>

            <p>
              Ocurrió un problema al comunicarnos con el servidor.
              Intenta nuevamente más tarde.
            </p>
          </div>

        </div>


        <!-- RESULTADO: PENDIENTE -->
        <div
          v-if="searched && !loading && resultType === 'pending'"
          class="result-box result-pending"
        >

          <div class="result-divider"></div>

          <div class="result-status-icon pending-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3 2"/>
            </svg>
          </div>

          <span class="status-label pending-label">
            CONSTANCIA EN PROCESO
          </span>

          <h3>Tu constancia aún no está disponible</h3>

          <p>
            Tu registro fue localizado correctamente.
            La constancia estará disponible una vez que
            se complete la validación de participación.
          </p>

          <div class="notice-box">
            <span class="notice-icon">i</span>

            <span>
              Puedes volver a consultar más adelante
              para verificar si tu documento ya está disponible.
            </span>
          </div>

        </div>


        <!-- RESULTADO: DISPONIBLE -->
        <div
          v-if="searched && !loading && resultType === 'available'"
          class="result-box result-success"
        >

          <div class="result-divider success-divider"></div>

          <div class="result-status-icon success-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="29"
              height="29"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>

          <span class="status-label success-label">
            CONSTANCIA DISPONIBLE
          </span>

          <h3>¡Tu constancia está lista!</h3>

          <p>
            Tu documento de participación en el Congreso ARGOS
            se encuentra disponible para descargar.
          </p>


          <!-- DOCUMENTO -->
          <div class="document-card">

            <div class="document-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M14 2v6h6"/>
                <path d="M8 13h8M8 17h8"/>
              </svg>
            </div>

            <div class="document-info">
              <strong>Constancia de participación</strong>
              <span>Congreso ARGOS</span>
              <small>Documento oficial personalizado</small>
            </div>

            <div class="document-check">
              ✓
            </div>

          </div>


          <a
            v-if="constancia.urlConstancia"
            :href="urlDescarga"
            target="_blank"
            rel="noopener noreferrer"
            class="download-button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <path d="m7 10 5 5 5-5"/>
              <path d="M12 15V3"/>
            </svg>

            Descargar constancia
          </a>

          <div
            v-else
            class="notice-box"
          >
            <span class="notice-icon">i</span>
            <span>
              Tu constancia está habilitada, pero el archivo
              todavía no está disponible para descarga.
              Contacta al área organizadora.
            </span>
          </div>

        </div>

      </section>


      <!-- INFORMACION INFERIOR -->
      <section class="help-section">

        <div class="help-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/>
            <path d="M12 17h.01"/>
          </svg>
        </div>

        <div>
          <strong>¿Necesitas ayuda?</strong>

          <p>
            Si tienes problemas para consultar tu constancia,
            comunícate con el equipo organizador del Congreso ARGOS.
          </p>
        </div>

      </section>

    </main>


    <!-- FOOTER -->
    <footer class="page-footer">

      <div class="footer-logo">
        <span>AR</span>
        ARGOS
      </div>

      <p>
        Congreso ARGOS · Instituto Tecnológico de Ensenada
      </p>

      <span class="footer-copy">
        © {{ new Date().getFullYear() }} Todos los derechos reservados.
      </span>

    </footer>

  </div>
</template>


<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import { API_URL } from "../../config/api";

const route = useRoute();
const EVENTO_ID = route.params.eventId;


// =====================================================
// ESTADOS
// =====================================================

const folio = ref("");
const loading = ref(false);
const searched = ref(false);
const errorInput = ref(false);

const resultType = ref("");

const constancia = ref({
  nombre: "",
  folio: "",
  constanciaDisponible: false,
  urlConstancia: null
});

// =====================================================
// URL DE DESCARGA
// =====================================================

const urlDescarga = computed(() => {
  const url = constancia.value.urlConstancia;

  if (!url) return "";

  if (url.startsWith("http")) {
    return url;
  }

  return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
});

// =====================================================
// VALIDAR FOLIO
// =====================================================

function validarFolio() {
  // Permitir solamente numeros.
  folio.value = folio.value.replace(/\D/g, "");

  errorInput.value = false;
}

// =====================================================
// LIMPIAR CONSULTA
// =====================================================

function limpiarConsulta() {
  folio.value = "";
  searched.value = false;
  resultType.value = "";
  errorInput.value = false;

  constancia.value = {
    nombre: "",
    folio: "",
    constanciaDisponible: false,
    urlConstancia: null
  };
}

// =====================================================
// CONSULTAR CONSTANCIA
// =====================================================

async function consultarConstancia() {

  validarFolio();

  if (!folio.value.trim()) {
    errorInput.value = true;
    return;
  }

  if (!API_URL || !EVENTO_ID) {
    console.error(
      "Falta configurar API_URL o no se recibio el ID del evento."
    );

    resultType.value = "connection-error";
    searched.value = true;
    return;
  }

  loading.value = true;
  searched.value = false;
  resultType.value = "";

  constancia.value = {
    nombre: "",
    folio: "",
    constanciaDisponible: false,
    urlConstancia: null
  };

  try {

    // Endpoint propuesto para que el backend consulte por folio.
    const response = await fetch(
      `${API_URL}/eventos/${EVENTO_ID}/constancias/consulta/${encodeURIComponent(folio.value)}`,
      {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      }
    );

    // Participante no encontrado.
    if (response.status === 404) {
      resultType.value = "not-found";
      searched.value = true;
      return;
    }

    if (!response.ok) {
      throw new Error("No se pudo consultar la constancia.");
    }

    const data = await response.json();

    // Guardar los datos recibidos.
    constancia.value = {
      nombre: data.nombre || "",
      folio: data.folio || folio.value,
      constanciaDisponible: data.constanciaDisponible === true,
      urlConstancia: data.urlConstancia || null
    };

    // No mostrar asistencias ni reglas internas.
    if (constancia.value.constanciaDisponible) {
      resultType.value = "available";
    } else {
      resultType.value = "pending";
    }

    searched.value = true;

  } catch (error) {

    console.error("Error al consultar constancia:", error);

    resultType.value = "connection-error";
    searched.value = true;

  } finally {

    loading.value = false;

  }

}
</script>


<style scoped>

/* =========================================
   CONTENEDOR PRINCIPAL
========================================= */

.constancia-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at 10% 10%, rgba(59, 130, 246, 0.10), transparent 30%),
    radial-gradient(circle at 90% 85%, rgba(212, 175, 55, 0.10), transparent 28%),
    linear-gradient(135deg, #f4f7fc 0%, #eaf0f9 100%);
  color: #172554;
  font-family: 'Inter', 'Segoe UI', sans-serif;
}

/* =========================================
   HEADER
========================================= */

.constancia-header {
  width: 100%;
  background: linear-gradient(110deg, #101f43 0%, #17366d 55%, #1e4b85 100%);
  padding: 22px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  box-shadow: 0 5px 22px rgba(15, 35, 75, 0.20);
  border-bottom: 3px solid #c9a44c;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-logo {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  background: linear-gradient(145deg, #e5c878, #b88c32);
  color: #14264b;
  font-size: 22px;
  font-weight: 900;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}

.header-brand strong {
  display: block;
  color: #ffffff;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 2px;
}

.header-brand span {
  display: block;
  margin-top: 4px;
  color: #cbd8ed;
  font-size: 11px;
  letter-spacing: 2.5px;
  text-transform: uppercase;
}

.header-label {
  color: #e7d29a;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.8px;
  text-transform: uppercase;
}

/* =========================================
   CONTENIDO
========================================= */

.constancia-main {
  width: 100%;
  max-width: 1100px;
  margin: auto;
  padding: 65px 24px 75px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.constancia-intro {
  text-align: center;
  max-width: 650px;
  margin-bottom: 35px;
}

.constancia-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 17px;
  border-radius: 30px;
  background: #e3ebf8;
  border: 1px solid #cbd9ef;
  color: #24477e;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.constancia-intro h1 {
  margin: 20px 0 12px;
  color: #14264b;
  font-size: clamp(30px, 5vw, 43px);
  font-weight: 850;
  line-height: 1.15;
  letter-spacing: -1.2px;
}

.constancia-intro p {
  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

/* =========================================
   TARJETA DE CONSULTA
========================================= */

.constancia-card {
  width: 100%;
  max-width: 560px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #e1e8f2;
  border-radius: 24px;
  box-shadow:
    0 20px 55px rgba(28, 50, 90, 0.10),
    0 3px 10px rgba(28, 50, 90, 0.04);
  position: relative;
  overflow: hidden;
}

.constancia-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(90deg, #17366d, #c9a44c, #17366d);
}

.card-icon {
  width: 62px;
  height: 62px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 19px;
  background: linear-gradient(145deg, #e9f0fb, #dce7f7);
  color: #1d477f;
  font-size: 28px;
  box-shadow: inset 0 0 0 1px #d3dfef;
}

.constancia-card h2 {
  margin-bottom: 10px;
  color: #172b50;
  font-size: 22px;
  font-weight: 800;
  text-align: center;
}

.constancia-card > p {
  margin-bottom: 28px;
  color: #718096;
  font-size: 14px;
  line-height: 1.7;
  text-align: center;
}

/* =========================================
   FORMULARIO
========================================= */

.constancia-card label {
  display: block;
  margin-bottom: 10px;
  color: #344563;
  font-size: 13px;
  font-weight: 750;
}

.folio-input,
.constancia-card input {
  width: 100%;
  height: 54px;
  padding: 0 17px;
  border: 1.5px solid #d9e2ef;
  border-radius: 12px;
  background: #f9fbfe;
  color: #172b50;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: 1px;
  outline: none;
  transition: all 0.25s ease;
}

.folio-input::placeholder,
.constancia-card input::placeholder {
  color: #a3afbf;
  font-weight: 400;
  letter-spacing: 0;
}

.folio-input:focus,
.constancia-card input:focus {
  background: #ffffff;
  border-color: #28558f;
  box-shadow: 0 0 0 4px rgba(40, 85, 143, 0.11);
}

.input-error {
  margin-top: 8px;
  color: #dc2626;
  font-size: 12px;
  font-weight: 600;
}

/* =========================================
   BOTÓN CONSULTAR
========================================= */

.btn-consultar,
.constancia-card button {
  width: 100%;
  min-height: 54px;
  margin-top: 20px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(110deg, #17366d, #24558f);
  color: #ffffff;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.4px;
  cursor: pointer;
  box-shadow: 0 7px 18px rgba(23, 54, 109, 0.22);
  transition: all 0.25s ease;
}

.btn-consultar:hover,
.constancia-card button:hover {
  transform: translateY(-2px);
  background: linear-gradient(110deg, #102954, #1c477e);
  box-shadow: 0 11px 23px rgba(23, 54, 109, 0.28);
}

.btn-consultar:disabled,
.constancia-card button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

/* =========================================
   ESTADOS DE CONSULTA
========================================= */

.resultado {
  margin-top: 25px;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  animation: aparecer 0.3s ease;
}

.resultado h3 {
  margin-bottom: 7px;
  font-size: 16px;
  font-weight: 800;
}

.resultado p {
  font-size: 13px;
  line-height: 1.7;
}

.not-found {
  background: #fff5f5;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.connection-error {
  background: #fff8eb;
  border: 1px solid #f5d7a1;
  color: #92400e;
}

.pending {
  background: #fff9e9;
  border: 1px solid #f0d995;
  color: #805d12;
}

.available {
  background: #effaf3;
  border: 1px solid #b9e5c8;
  color: #17663b;
}

/* =========================================
   TARJETA DE CONSTANCIA DISPONIBLE
========================================= */

.document-card {
  margin-top: 20px;
  padding: 23px;
  background: #ffffff;
  border: 1px solid #d8e6dc;
  border-radius: 16px;
  box-shadow: 0 7px 20px rgba(30, 80, 50, 0.06);
}

.document-card h3 {
  color: #174b30;
  font-size: 17px;
  font-weight: 800;
}

.document-card p {
  margin-top: 7px;
  color: #64748b;
  font-size: 13px;
}

.document-card a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 49px;
  margin-top: 17px;
  border-radius: 11px;
  background: linear-gradient(110deg, #17683d, #21864f);
  color: white;
  font-size: 13px;
  font-weight: 800;
  text-decoration: none;
  transition: all 0.25s ease;
}

.document-card a:hover {
  transform: translateY(-2px);
  background: #125631;
  box-shadow: 0 7px 16px rgba(23, 104, 61, 0.2);
}

/* =========================================
   LOADING
========================================= */

.loading-spinner {
  width: 28px;
  height: 28px;
  margin: 20px auto;
  border: 3px solid #dce6f3;
  border-top-color: #1e4b85;
  border-radius: 50%;
  animation: girar 0.8s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =========================================
   FOOTER
========================================= */

.constancia-footer {
  margin-top: auto;
  padding: 23px 20px;
  background: #101f43;
  border-top: 3px solid #c9a44c;
  color: #cbd5e1;
  text-align: center;
  font-size: 12px;
  line-height: 1.8;
}

.constancia-footer strong {
  color: #ffffff;
  font-weight: 750;
}

/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 600px) {
  .constancia-header {
    padding: 18px 20px;
  }

  .header-label {
    display: none;
  }

  .constancia-main {
    padding: 45px 16px 55px;
  }

  .constancia-card {
    padding: 30px 22px;
    border-radius: 19px;
  }

  .constancia-intro h1 {
    font-size: 31px;
  }

}

</style>

