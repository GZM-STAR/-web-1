// JavaScript for 程序员的小店
// 使用ES5语法确保IE11兼容性

// 商品数据数组
var products = [
    {
        id: 1,
        name: '机械键盘',
        price: '¥299.00',
        image: '../img/商品列表/机械键盘.png',
        sku: 'KEY001',
        stock: 100,
        sales: 1234,
        description: '这款机械键盘采用Cherry MX红轴，按键手感舒适，适合长时间编程使用。键盘采用全键无冲设计，支持自定义宏设置，让你的编程效率更高。键盘采用铝合金外壳，坚固耐用，同时保持了较轻的重量。背部设计有USB接口，可以方便地连接其他设备。',
        specs: [
            { param: '键盘类型', value: '机械键盘' },
            { param: '轴体', value: 'Cherry MX红轴' },
            { param: '按键数', value: '104键' },
            { param: '连接方式', value: 'USB有线' },
            { param: '背光', value: 'RGB背光' },
            { param: '尺寸', value: '440mm × 140mm × 40mm' },
            { param: '重量', value: '1.2kg' }
        ]
    },
    {
        id: 2,
        name: '编程鼠标',
        price: '¥199.00',
        image: '../img/商品列表/编程鼠标.png',
        sku: 'MOU001',
        stock: 80,
        sales: 2345,
        description: '这款编程鼠标采用人体工学设计，长时间使用不易疲劳。鼠标配备了12个可编程按键，可以根据自己的需求进行自定义设置。鼠标支持最高16000 DPI，定位精准，适合各种编程和设计工作。鼠标采用有线连接方式，确保数据传输的稳定性。',
        specs: [
            { param: '鼠标类型', value: '游戏鼠标' },
            { param: '按键数', value: '12键' },
            { param: 'DPI', value: '100-16000' },
            { param: '连接方式', value: 'USB有线' },
            { param: '传感器', value: '光学传感器' },
            { param: '尺寸', value: '127mm × 67mm × 44mm' },
            { param: '重量', value: '100g' }
        ]
    },
    {
        id: 3,
        name: '4K显示器',
        price: '¥2999.00',
        image: '../img/商品列表/4K显示器.png',
        sku: 'DIS001',
        stock: 50,
        sales: 892,
        description: '这款4K显示器分辨率高达3840×2160，显示效果细腻清晰。显示器采用IPS面板，色彩还原度高，视角广。显示器支持HDR10，画面更加生动逼真。显示器配备了多个接口，包括HDMI、DisplayPort和USB-C，可以方便地连接各种设备。',
        specs: [
            { param: '屏幕尺寸', value: '27英寸' },
            { param: '分辨率', value: '3840×2160' },
            { param: '面板类型', value: 'IPS' },
            { param: '刷新率', value: '60Hz' },
            { param: '响应时间', value: '5ms' },
            { param: '接口', value: 'HDMI×2, DisplayPort×1, USB-C×1' },
            { param: '尺寸', value: '610mm × 360mm × 50mm' }
        ]
    },
    {
        id: 4,
        name: '编程笔记本',
        price: '¥8999.00',
        image: '../img/商品列表/编程笔记本.png',
        sku: 'LAP001',
        stock: 30,
        sales: 456,
        description: '这款编程笔记本配备了最新的处理器和独立显卡，可以轻松应对各种编程和开发工作。笔记本采用全金属机身，坚固耐用。键盘采用背光设计，适合在各种环境下使用。笔记本配备了大容量电池，可以提供长时间的续航。',
        specs: [
            { param: '处理器', value: 'Intel Core i7-11700H' },
            { param: '显卡', value: 'NVIDIA GeForce RTX 3060' },
            { param: '内存', value: '16GB DDR4' },
            { param: '存储', value: '512GB SSD' },
            { param: '屏幕尺寸', value: '15.6英寸' },
            { param: '分辨率', value: '1920×1080' },
            { param: '重量', value: '2.3kg' }
        ]
    },
    {
        id: 5,
        name: '专业IDE',
        price: '¥1999.00',
        image: '../img/商品列表/专业IDE.png',
        sku: 'IDE001',
        stock: 999,
        sales: 5678,
        description: '这款专业IDE集成了代码编辑、调试、测试和部署等功能，支持多种编程语言。IDE提供了智能代码补全、语法高亮、代码重构等功能，可以大大提高编程效率。IDE支持插件扩展，可以根据自己的需求进行定制。',
        specs: [
            { param: '软件类型', value: '集成开发环境' },
            { param: '支持语言', value: 'Java, Python, JavaScript, C++等' },
            { param: '平台', value: 'Windows, macOS, Linux' },
            { param: '版本', value: '2024.1' },
            { param: '许可证', value: '年订阅' },
            { param: '更新周期', value: '每月' },
            { param: '客服支持', value: '7×24小时' }
        ]
    },
    {
        id: 6,
        name: 'VPN服务',
        price: '¥99.00/年',
        image: '../img/商品列表/VPN.png',
        sku: 'VPN001',
        stock: 999,
        sales: 7890,
        description: '这款VPN服务提供高速稳定的网络连接，可以访问全球各种网站和服务。VPN采用AES-256加密技术，保护用户的隐私和数据安全。VPN支持多种设备同时连接，包括电脑、手机、平板等。VPN提供了24小时客服支持，可以随时解决用户的问题。',
        specs: [
            { param: '服务类型', value: '虚拟专用网络' },
            { param: '加密技术', value: 'AES-256' },
            { param: '服务器数量', value: '1000+台' },
            { param: '支持设备', value: '5台' },
            { param: '平台', value: 'Windows, macOS, Linux, iOS, Android' },
            { param: '带宽', value: '无限' },
            { param: '客服支持', value: '24小时' }
        ]
    },
    {
        id: 7,
        name: '云存储',
        price: '¥199.00/年',
        image: '../img/商品列表/云存储.png',
        sku: 'STR001',
        stock: 999,
        sales: 3456,
        description: '这款云存储服务提供大容量的存储空间，可以安全地存储各种文件和数据。云存储采用多重备份技术，确保数据的安全性和可靠性。云存储支持多种设备访问，可以随时随地查看和管理自己的文件。云存储提供了文件共享功能，可以方便地与他人共享文件。',
        specs: [
            { param: '服务类型', value: '云存储' },
            { param: '存储空间', value: '1TB' },
            { param: '上传速度', value: '无限' },
            { param: '下载速度', value: '无限' },
            { param: '支持设备', value: 'Windows, macOS, Linux, iOS, Android' },
            { param: '备份功能', value: '自动备份' },
            { param: '共享功能', value: '支持' }
        ]
    },
    {
        id: 8,
        name: '协作工具',
        price: '¥299.00/年',
        image: '../img/商品列表/协作工具.png',
        sku: 'COL001',
        stock: 999,
        sales: 4567,
        description: '这款协作工具可以帮助团队成员更好地进行沟通和协作。工具提供了任务管理、文件共享、实时聊天等功能，可以提高团队的工作效率。工具支持多种设备访问，可以随时随地参与团队协作。工具提供了数据分析功能，可以帮助团队了解自己的工作情况。',
        specs: [
            { param: '软件类型', value: '团队协作工具' },
            { param: '功能', value: '任务管理、文件共享、实时聊天' },
            { param: '支持用户数', value: '50人' },
            { param: '平台', value: 'Windows, macOS, Linux, iOS, Android' },
            { param: '存储空间', value: '50GB' },
            { param: '版本', value: '2024.1' },
            { param: '客服支持', value: '24小时' }
        ]
    },
    {
        id: 9,
        name: 'JavaScript权威指南',
        price: '¥89.00',
        image: '../img/商品列表/JavaScript权威指南.png',
        sku: 'BOO001',
        stock: 50,
        sales: 6789,
        description: '这本书是JavaScript语言的权威指南，全面介绍了JavaScript的语法、特性和API。书中包含了大量的示例代码和实践经验，可以帮助读者快速掌握JavaScript编程。这本书适合有一定编程基础的读者阅读，是学习JavaScript的必备书籍。',
        specs: [
            { param: '书名', value: 'JavaScript权威指南' },
            { param: '作者', value: 'David Flanagan' },
            { param: '出版社', value: '机械工业出版社' },
            { param: '出版时间', value: '2020年' },
            { param: '页数', value: '1200页' },
            { param: 'ISBN', value: '9787111650161' },
            { param: '定价', value: '¥129.00' }
        ]
    },
    {
        id: 10,
        name: 'Python编程从入门到精通',
        price: '¥69.00',
        image: '../img/商品列表/Python从入门到精通.png',
        sku: 'BOO002',
        stock: 60,
        sales: 8901,
        description: '这本书是Python编程的入门指南，从基础语法开始，逐步介绍了Python的各种特性和应用。书中包含了大量的示例代码和实践项目，可以帮助读者快速掌握Python编程。这本书适合没有编程基础的读者阅读，是学习Python的理想选择。',
        specs: [
            { param: '书名', value: 'Python编程从入门到精通' },
            { param: '作者', value: 'Eric Matthes' },
            { param: '出版社', value: '人民邮电出版社' },
            { param: '出版时间', value: '2021年' },
            { param: '页数', value: '500页' },
            { param: 'ISBN', value: '9787115556640' },
            { param: '定价', value: '¥99.00' }
        ]
    },
    {
        id: 11,
        name: '算法导论',
        price: '¥129.00',
        image: '../img/商品列表/算法导论.png',
        sku: 'BOO003',
        stock: 40,
        sales: 3456,
        description: '这本书是算法领域的经典教材，全面介绍了各种算法的设计和分析。书中包含了大量的数学证明和示例代码，可以帮助读者深入理解算法的原理和应用。这本书适合计算机相关专业的学生和工程师阅读，是学习算法的必备书籍。',
        specs: [
            { param: '书名', value: '算法导论' },
            { param: '作者', value: 'Thomas H. Cormen' },
            { param: '出版社', value: '机械工业出版社' },
            { param: '出版时间', value: '2022年' },
            { param: '页数', value: '1300页' },
            { param: 'ISBN', value: '9787111697967' },
            { param: '定价', value: '¥159.00' }
        ]
    },
    {
        id: 12,
        name: '设计模式',
        price: '¥79.00',
        image: '../img/商品列表/设计模式.png',
        sku: 'BOO004',
        stock: 55,
        sales: 4567,
        description: '这本书介绍了软件设计中的23种设计模式，包括创建型模式、结构型模式和行为型模式。书中包含了大量的示例代码和实践经验，可以帮助读者理解和应用设计模式。这本书适合有一定编程经验的读者阅读，是学习软件设计的重要参考资料。',
        specs: [
            { param: '书名', value: '设计模式' },
            { param: '作者', value: 'Erich Gamma' },
            { param: '出版社', value: '机械工业出版社' },
            { param: '出版时间', value: '2019年' },
            { param: '页数', value: '400页' },
            { param: 'ISBN', value: '9787111621098' },
            { param: '定价', value: '¥99.00' }
        ]
    }
];

// 解析URL参数
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? 1 : parseInt(decodeURIComponent(results[1].replace(/\+/g, ' ')));
}

// 动态加载商品详情
function initProductDetail() {
    // 检查是否在商品详情页面
    var productDetail = document.querySelector('.product-detail');
    if (!productDetail) return;
    
    // 获取商品ID
    var productId = getUrlParameter('id');
    
    // 查找对应商品
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }
    
    // 如果没有找到商品，使用默认商品
    if (!product) product = products[0];
    
    // 更新页面标题
    document.title = '程序员的小店 - ' + product.name;
    
    // 更新元标签
    var metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
        metaKeywords.setAttribute('content', '程序员,商品详情,' + product.name);
    }
    
    // 更新商品图片
    var productImage = document.querySelector('.product-main-img');
    if (productImage) {
        productImage.src = product.image;
        productImage.alt = product.name;
        productImage.onerror = function() {
            this.onerror = null;
            this.src = 'https://via.placeholder.com/600x400?text=' + product.name;
        };
    }
    
    // 更新商品信息
    var productName = document.querySelector('.product-info h3');
    if (productName) {
        productName.textContent = product.name;
    }
    
    var productPrice = document.querySelector('.product-price');
    if (productPrice) {
        productPrice.textContent = product.price;
    }
    
    // 更新商品编号、库存和销量信息
    var productInfoParagraphs = productDetail.querySelectorAll('.product-info p');
    if (productInfoParagraphs.length >= 4) {
        productInfoParagraphs[1].textContent = '商品编号：' + product.sku;
        productInfoParagraphs[2].textContent = '库存：' + product.stock + '件';
    }
    
    var salesCounter = productDetail.querySelector('.sales-counter');
    if (salesCounter) {
        salesCounter.setAttribute('data-target', product.sales);
    }
    
    // 更新商品描述
    var productDescription = productDetail.querySelector('.product-description p');
    if (productDescription) {
        productDescription.innerHTML = product.description.replace(/\n/g, '<br>');
    }
    
    // 更新商品参数
    var specsTable = document.querySelector('.specs-table');
    if (specsTable) {
        // 清空现有参数行
        var existingRows = specsTable.querySelectorAll('tr:not(:first-child)');
        for (var i = 0; i < existingRows.length; i++) {
            existingRows[i].remove();
        }
        
        // 添加新参数行
        for (var i = 0; i < product.specs.length; i++) {
            var spec = product.specs[i];
            var row = document.createElement('tr');
            var paramCell = document.createElement('td');
            var valueCell = document.createElement('td');
            
            paramCell.textContent = spec.param;
            valueCell.textContent = spec.value;
            
            row.appendChild(paramCell);
            row.appendChild(valueCell);
            specsTable.appendChild(row);
        }
    }
    
    // 重新初始化销量计数器
    initSalesCounter();
}

// DOM加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initCodeRain();
    initSlider();
    initMobileMenu();
    initBackToTop();
    initMusicControl();
    initFormValidation();
    initSalesCounter();
    initProductDetail();
    // 初始化多媒体功能
    initMusicPlayer();
    initVideoPlayer();
    // 初始化联系表单
    initContactForm();
});

// 代码雨效果
function initCodeRain() {
    var canvas = document.getElementById('code-rain');
    if (!canvas) return;
    
    var ctx = canvas.getContext('2d');
    
    // 设置canvas尺寸
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // 字符数组
    var chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    chars = chars.split('');
    
    // 列宽
    var fontSize = 14;
    var columns = canvas.width / fontSize;
    
    // 每列的y坐标
    var drops = [];
    for (var i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    // 绘制函数
    function draw() {
        // 半透明背景
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 设置字符颜色和字体
        ctx.fillStyle = '#00D4AA';
        ctx.font = fontSize + 'px monospace';
        
        // 绘制字符
        for (var i = 0; i < drops.length; i++) {
            var text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            // 如果字符到底部或随机重置
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            drops[i]++;
        }
    }
    
    // 每50ms绘制一次
    setInterval(draw, 50);
    
    // 窗口大小改变时重新设置canvas尺寸
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        columns = canvas.width / fontSize;
        drops = [];
        for (var i = 0; i < columns; i++) {
            drops[i] = 1;
        }
    });
}

// 图片轮播
function initSlider() {
    var slider = document.querySelector('.slider');
    if (!slider) return;
    
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.querySelector('.prev');
    var nextBtn = document.querySelector('.next');
    var indicators = document.querySelectorAll('.indicator');
    
    var currentSlide = 0;
    var slideInterval = setInterval(nextSlide, 3000);
    
    // 显示指定幻灯片
    function showSlide(index) {
        // 隐藏所有幻灯片
        for (var i = 0; i < slides.length; i++) {
            slides[i].classList.remove('active');
            indicators[i].classList.remove('active');
        }
        
        // 显示当前幻灯片
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    // 下一张幻灯片
    function nextSlide() {
        var newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }
    
    // 上一张幻灯片
    function prevSlide() {
        var newIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(newIndex);
    }
    
    // 事件监听
    nextBtn.addEventListener('click', function() {
        clearInterval(slideInterval);
        nextSlide();
        slideInterval = setInterval(nextSlide, 3000);
    });
    
    prevBtn.addEventListener('click', function() {
        clearInterval(slideInterval);
        prevSlide();
        slideInterval = setInterval(nextSlide, 3000);
    });
    
    // 指示器点击
    for (var i = 0; i < indicators.length; i++) {
        indicators[i].addEventListener('click', (function(index) {
            return function() {
                clearInterval(slideInterval);
                showSlide(index);
                slideInterval = setInterval(nextSlide, 3000);
            };
        })(i));
    }
    
    // 鼠标悬停暂停
    slider.addEventListener('mouseenter', function() {
        clearInterval(slideInterval);
    });
    
    slider.addEventListener('mouseleave', function() {
        slideInterval = setInterval(nextSlide, 3000);
    });
}

// 移动端菜单
function initMobileMenu() {
    var hamburger = document.querySelector('.hamburger');
    var navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // 汉堡菜单动画
        var spans = hamburger.querySelectorAll('span');
        spans[0].classList.toggle('rotate-45');
        spans[1].classList.toggle('opacity-0');
        spans[2].classList.toggle('rotate--45');
    });
    
    // 点击菜单项后关闭菜单
    var navLinks = document.querySelectorAll('.nav-link');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    }
}

// 回到顶部按钮
function initBackToTop() {
    var backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;
    
    // 滚动事件监听
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // 点击事件
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 背景音乐控制
function initMusicControl() {
    var musicControl = document.getElementById('music-control');
    var backgroundMusic = document.getElementById('background-music');
    
    if (!musicControl || !backgroundMusic) return;
    
    var isPlaying = false;
    backgroundMusic.muted = true;
    
    musicControl.addEventListener('click', function() {
        isPlaying = !isPlaying;
        
        if (isPlaying) {
            backgroundMusic.muted = false;
            musicControl.innerHTML = '♪';
        } else {
            backgroundMusic.muted = true;
            musicControl.innerHTML = '♫';
        }
    });
}

// 表单验证
function initFormValidation() {
    var forms = document.querySelectorAll('form');
    
    for (var i = 0; i < forms.length; i++) {
        forms[i].addEventListener('submit', function(e) {
            var isValid = true;
            var requiredFields = this.querySelectorAll('[required]');
            
            // 清除之前的错误信息
            var errorMessages = this.querySelectorAll('.form-error');
            for (var j = 0; j < errorMessages.length; j++) {
                errorMessages[j].remove();
            }
            
            // 验证必填字段
            for (var j = 0; j < requiredFields.length; j++) {
                var field = requiredFields[j];
                
                if (!field.value.trim()) {
                    isValid = false;
                    showError(field, '此字段为必填项');
                } else if (field.type === 'email' && !isValidEmail(field.value)) {
                    isValid = false;
                    showError(field, '请输入有效的邮箱地址');
                } else if (field.type === 'tel' && !isValidPhone(field.value)) {
                    isValid = false;
                    showError(field, '请输入有效的手机号码');
                }
            }
            
            // 实时字数统计
            var textareas = this.querySelectorAll('textarea[data-max-length]');
            for (var j = 0; j < textareas.length; j++) {
                var textarea = textareas[j];
                var maxLength = parseInt(textarea.getAttribute('data-max-length'));
                var currentLength = textarea.value.length;
                
                if (currentLength > maxLength) {
                    isValid = false;
                    showError(textarea, '字数不能超过' + maxLength + '个');
                }
            }
            
            if (!isValid) {
                e.preventDefault();
            }
        });
        
        // 实时验证
        var requiredFields = forms[i].querySelectorAll('[required]');
        for (var j = 0; j < requiredFields.length; j++) {
            requiredFields[j].addEventListener('input', function() {
                var error = this.parentNode.querySelector('.form-error');
                if (error) {
                    error.remove();
                }
            });
        }
    }
    
    // 显示错误信息
    function showError(field, message) {
        var errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
    
    // 邮箱验证
    function isValidEmail(email) {
        var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(email);
    }
    
    // 手机号验证
    function isValidPhone(phone) {
        var phoneRegex = /^1[3-9]\d{9}$/;
        return phoneRegex.test(phone);
    }
}

// 实时销量计数器
function initSalesCounter() {
    var counters = document.querySelectorAll('.sales-counter');
    if (counters.length === 0) return;
    
    for (var i = 0; i < counters.length; i++) {
        var counter = counters[i];
        var target = parseInt(counter.getAttribute('data-target'));
        var current = 0;
        var increment = Math.ceil(target / 100);
        
        var timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = current.toLocaleString();
        }, 20);
    }
}

// 窗口大小改变时重新初始化
window.addEventListener('resize', function() {
    // 重新初始化代码雨
    var canvas = document.getElementById('code-rain');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// 音乐播放器功能 - 简化修复版
function initMusicPlayer() {
    var musicPlayer = document.getElementById('music-player');
    if (!musicPlayer) {
        console.log('Music player element not found');
        return;
    }
    
    // 播放列表数据 - 默认播放world.execute(me)
    var musicPlaylist = [
        {
            title: 'world.execute(me)',
            artist: 'Mili',
            src: '../media/Mili - world.execute (me) ;.mp3',
            cover: '../media/mili.jpg'
        }
    ];
    
    // DOM元素检查
    var playBtn = document.getElementById('play-btn');
    if (!playBtn) {
        console.log('Play button not found');
        return;
    }
    
    // 创建音频元素
    var audio = new Audio();
    var isPlaying = false;
    var currentSongIndex = 0;
    var isExpanded = true;
    
    // DOM元素
    var miniPlayBtn = document.getElementById('mini-play-btn');
    var playlistContainer = document.getElementById('playlist');
    var playlistItems = document.getElementById('playlist-items');
    var currentSongTitle = document.getElementById('current-song-title');
    var currentSongArtist = document.getElementById('current-song-artist');
    var albumCover = document.querySelector('.album-cover');
    var musicProgressBar = document.getElementById('music-progress-bar');
    var currentSongTime = document.getElementById('current-song-time');
    var songDuration = document.getElementById('song-duration');
    
    // 初始化播放器
    function initPlayer() {
        console.log('Initializing music player...');
        
        // 设置当前播放歌曲
        var currentSong = musicPlaylist[currentSongIndex];
        audio.src = currentSong.src;
        
        // 更新界面显示
        if (currentSongTitle) currentSongTitle.textContent = currentSong.title;
        if (currentSongArtist) currentSongArtist.textContent = currentSong.artist;
        if (albumCover) albumCover.src = currentSong.cover;
        if (volumeSlider) audio.volume = volumeSlider.value;
        
        // 重置进度条
        if (musicProgressBar) musicProgressBar.style.width = '0%';
        if (currentSongTime) currentSongTime.textContent = '0:00';
        if (songDuration) songDuration.textContent = '0:00';
        
        // 预加载音频
        audio.load();
        
        console.log('Music player initialized, current song:', currentSong.title);
    }
    
    // 播放/暂停功能 - 简化版
    function togglePlay() {
        console.log('Toggle play called, current state:', isPlaying ? 'playing' : 'paused');
        
        if (isPlaying) {
            // 暂停音乐
            audio.pause();
            isPlaying = false;
            // 更新播放按钮UI
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.classList.remove('playing');
            if (miniPlayBtn) {
                miniPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
            console.log('Music paused');
        } else {
            // 播放音乐
            audio.play().then(function() {
                isPlaying = true;
                // 更新播放按钮UI
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                playBtn.classList.add('playing');
                if (miniPlayBtn) {
                    miniPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }
                console.log('Music started playing');
            }).catch(function(err) {
                console.error('Failed to play music:', err);
                // 显示错误信息
                alert('播放失败: ' + err.message);
            });
        }
    }
    
    // 格式化时间
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        var mins = Math.floor(seconds / 60);
        var secs = Math.floor(seconds % 60);
        return mins + ':' + (secs < 10 ? '0' : '') + secs;
    }
    
    // 更新进度条
    function updateProgress() {
        if (isNaN(audio.duration) || !musicProgressBar || !currentSongTime || !songDuration) return;
        var progress = (audio.currentTime / audio.duration) * 100;
        musicProgressBar.style.width = progress + '%';
        currentSongTime.textContent = formatTime(audio.currentTime);
        songDuration.textContent = formatTime(audio.duration);
    }
    
    // 跳转到指定位置
    function seek(e) {
        if (isNaN(audio.duration) || !musicProgressBar) return;
        var progressContainer = musicProgressBar.parentNode;
        var rect = progressContainer.getBoundingClientRect();
        var percent = (e.clientX - rect.left) / rect.width;
        audio.currentTime = percent * audio.duration;
    }
    
    // 切换播放器展开/收起状态
    function togglePlayerExpand() {
        isExpanded = !isExpanded;
        if (isExpanded) {
            musicPlayer.classList.remove('minimized');
        } else {
            musicPlayer.classList.add('minimized');
        }
    }
    
    // 事件监听 - 只绑定存在的元素
    playBtn.addEventListener('click', togglePlay);
    
    // 迷你播放按钮事件监听
    if (miniPlayBtn) {
        miniPlayBtn.addEventListener('click', togglePlay);
    }
    

    

    
    // 进度条点击事件
    if (musicProgressBar) {
        musicProgressBar.parentNode.addEventListener('click', seek);
    }
    
    // 音频事件
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', function() {
        isPlaying = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        playBtn.classList.remove('playing');
        if (miniPlayBtn) {
            miniPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
        console.log('Music ended');
    });
    
    // 初始化
    initPlayer();
    
    console.log('音乐播放器初始化完成');
}

// 视频播放器功能 - 简化版，使用浏览器默认控件
function initVideoPlayer() {
    var video = document.getElementById('main-video');
    if (!video) {
        console.log('Video element not found');
        return;
    }
    
    // 只添加基本的错误监听
    video.addEventListener('error', function(e) {
        console.log('Video error:', e);
        if (video.error) {
            console.log('Error code:', video.error.code);
            // 错误代码说明：
            // 1 = MEDIA_ERR_ABORTED - 用户终止了加载
            // 2 = MEDIA_ERR_NETWORK - 网络错误
            // 3 = MEDIA_ERR_DECODE - 解码错误
            // 4 = MEDIA_ERR_SRC_NOT_SUPPORTED - 视频格式不支持
        }
    });
    
    // 添加视频可以播放监听
    video.addEventListener('canplay', function() {
        console.log('Video can play');
    });
    
    // 添加视频加载完成监听
    video.addEventListener('loadeddata', function() {
        console.log('Video loaded data');
        console.log('Video duration:', video.duration);
    });
    
    console.log('Video player initialized with default controls');
}

// 联系表单处理
function initContactForm() {
    var contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    // 字符计数功能
    var messageTextarea = document.getElementById('message');
    var charCount = document.querySelector('.char-count');
    
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            var currentLength = this.value.length;
            var maxLength = this.getAttribute('maxlength') || 500;
            charCount.textContent = currentLength + '/' + maxLength;
            
            // 超过字数限制时显示警告
            if (currentLength > maxLength) {
                charCount.style.color = '#ff4444';
            } else {
                charCount.style.color = '#666';
            }
        });
    }
    
    // 表单提交处理
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 表单验证
        if (!contactForm.checkValidity()) {
            // 如果表单无效，触发浏览器默认的验证提示
            contactForm.reportValidity();
            return;
        }
        
        // 收集表单数据
        var formData = new FormData(contactForm);
        var messageData = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // 模拟提交过程
        console.log('提交的留言数据:', messageData);
        
        // 显示成功消息
        var successMessage = document.getElementById('success-message');
        if (successMessage) {
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';
        }
        
        // 可以在这里添加更多处理，比如：
        // 1. 将数据存储到localStorage
        // 2. 显示提交成功的动画效果
        // 3. 重置表单
        contactForm.reset();
    });
}

// 性能优化策略：延迟加载非关键资源
function initPerformanceOptimizations() {
    // 延迟加载图片
    var lazyImages = document.querySelectorAll('img[data-src]');
    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var image = entry.target;
                    image.src = image.dataset.src;
                    image.removeAttribute('data-src');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        lazyImages.forEach(function(image) {
            imageObserver.observe(image);
        });
    }
    
    // 减少DOM访问次数
    // 使用事件委托优化事件监听
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('lazy-load-btn')) {
            // 懒加载内容处理
            console.log('Lazy loading content...');
        }
    });
    
    // 优化滚动性能
    var ticking = false;
    function updateOnScroll() {
        // 滚动时需要执行的操作
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });
    
    // 预加载关键资源
    var preloadLinks = document.querySelectorAll('link[rel="preload"]');
    if (preloadLinks.length === 0) {
        var criticalFont = document.createElement('link');
        criticalFont.rel = 'preload';
        criticalFont.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        criticalFont.as = 'style';
        document.head.appendChild(criticalFont);
    }
}

// 在DOM加载完成后初始化性能优化
window.addEventListener('DOMContentLoaded', function() {
    initPerformanceOptimizations();
});