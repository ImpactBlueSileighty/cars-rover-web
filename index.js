    // --- Логика интерфейса ---

        // 1. Обработка нажатий клавиатуры
        document.addEventListener('keydown', handleKey);
        document.addEventListener('keyup', handleKey);

        function handleKey(e) {
            const key = e.key.toLowerCase();
            const isDown = e.type === 'keydown';
            
            // Визуальная подсветка кнопок
            const element = document.getElementById(`key-${key}`);
            if (element) {
                if (isDown) element.classList.add('active');
                else element.classList.remove('active');
                
                // Здесь будет отправка команды на сервер
                sendCommand(key, isDown);
            }
        }

        // 2. Функция отправки команд (заглушка)
        function sendCommand(key, isPressed) {
            // В будущем здесь будет: socket.send(JSON.stringify({move: key, state: isPressed}));
            // console.log(`Command: ${key} is ${isPressed ? 'pressed' : 'released'}`);
        }

        // 3. Эмуляция получения телеметрии (чтобы ты увидел, как оно живет)
        setInterval(() => {
            // Фейковые данные (симуляция обновления с робота)
            updateTelemetry('spd-val', (Math.random() * 2).toFixed(1));
            updateTelemetry('bat-val', (12 + Math.random()).toFixed(1));
            updateTelemetry('cpu-val', (40 + Math.random() * 5).toFixed(0) + '°C');
            
            // Имитация "пинг" эффекта
            const ping = Math.floor(80 + Math.random() * 40);
            document.getElementById('ping-val').innerText = ping + " ms";
        }, 1000);

        function updateTelemetry(id, value) {
            const el = document.getElementById(id);
            // Анимация цвета при изменении (вспышка)
            el.style.color = '#fff';
            el.innerText = value;
            setTimeout(() => el.style.color = 'var(--accent-color)', 200);
        }

        // 4. Логгер
        function log(msg, type='info') {
            const panel = document.getElementById('log-panel');
            const div = document.createElement('div');
            div.className = `log-entry log-${type}`;
            div.innerText = `[${new Date().toLocaleTimeString()}] ${msg}`;
            panel.prepend(div);
        }

        // Имитация подключения через 2 секунды
        setTimeout(() => {
            const status = document.getElementById('connection-status');
            status.innerText = "ONLINE (VPN)";
            status.classList.add('connected');
            log("Connected to Robot VPN Gateway 10.8.0.2");
        }, 2000);
