 let contador = 0;

        function lanzar() {
            contador++;
            const limite = document.getElementById("limite").value;
            const pantalla = document.getElementById("pantalla");
            const trofeo = document.getElementById("trofeo");
            const msj = document.getElementById("mensaje");
            const txtInt = document.getElementById("int-txt");

            txtInt.innerText = contador;

            // Lógica normal
            let num = Math.floor(Math.random() * limite) + 1;
            pantalla.innerText = num;
            
            // Limpiar efectos previos
            trofeo.style.display = "none";
            msj.style.display = "none";

            // Lógica especial de Ganador
            if (contador === 5) {
                trofeo.style.display = "block";
                trofeo.classList.add("pop");
                msj.style.display = "block";
                
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#ffffff', '#FFD700', '#4df34d']
                });

                contador = 0; // Reiniciamos el ciclo
            }
        }