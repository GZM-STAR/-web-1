// 博客文章数据
const blogPosts = {
    1: {
        title: "JavaScript性能优化技巧",
        date: "2024-05-15",
        author: "张三",
        category: "前端开发",
        views: "1234",
        content: `
            <img src="../img/技术博客/JavaScript性能优化技巧.png" alt="JavaScript性能优化" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. 减少DOM操作</h3>
            <p>DOM操作是JavaScript中最昂贵的操作之一，因此应该尽量减少DOM操作的次数。</p>
            <p>例如，不要在循环中频繁地更新DOM，而是应该先构建好HTML字符串，然后一次性插入到DOM中：</p>
            <pre><code>var html = '';
for (var i = 0; i < 1000; i++) {
    html += '&lt;li&gt;Item ' + i + '&lt;/li&gt;';
}
document.getElementById('list').innerHTML = html;</code></pre>
            
            <h3>2. 使用事件委托</h3>
            <p>事件委托是一种优化事件处理的技术，它利用了事件冒泡的原理，将事件处理程序绑定到父元素上，而不是每个子元素上。</p>
            <p>这样可以减少事件处理程序的数量，提高性能：</p>
            <pre><code>document.getElementById('list').addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        // 处理点击事件
        console.log('Clicked on item:', e.target.textContent);
    }
});</code></pre>
            
            <h3>3. 优化循环</h3>
            <p>循环是JavaScript中常用的结构，优化循环可以显著提高性能。</p>
            <p>例如，缓存数组长度，使用正向循环而不是反向循环：</p>
            <pre><code>// 优化前
for (var i = 0; i < arr.length; i++) {
    // 处理数组元素
}

// 优化后
var len = arr.length;
for (var i = 0; i < len; i++) {
    // 处理数组元素
}</code></pre>
            
            <h3>4. 使用防抖和节流</h3>
            <p>防抖和节流是两种常用的性能优化技术，用于限制事件处理程序的执行频率。</p>
            <p>防抖（Debounce）：在事件触发n秒后才执行函数，如果在n秒内又触发了事件，则重新计时。</p>
            <p>节流（Throttle）：在事件触发n秒内只执行一次函数。</p>
            <pre><code>// 防抖函数
function debounce(func, wait) {
    var timeout;
    return function() {
        var context = this;
        var args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            func.apply(context, args);
        }, wait);
    };
}

// 节流函数
function throttle(func, wait) {
    var lastTime = 0;
    return function() {
        var now = Date.now();
        if (now - lastTime > wait) {
            func.apply(this, arguments);
            lastTime = now;
        }
    };
}</code></pre>
            
            <h3>5. 使用Web Workers</h3>
            <p>Web Workers允许你在后台线程中运行JavaScript代码，这样可以避免阻塞主线程，提高页面的响应性。</p>
            <p>适合处理大量计算密集型任务：</p>
            <pre><code>// 主线程
var worker = new Worker('worker.js');
worker.postMessage({ data: '需要处理的数据' });
worker.onmessage = function(e) {
    console.log('处理结果:', e.data);
};

// worker.js
self.onmessage = function(e) {
    var data = e.data.data;
    // 进行大量计算
    var result = heavyComputation(data);
    self.postMessage(result);
};</code></pre>
        `
    },
    2: {
        title: "React Hooks最佳实践",
        date: "2024-05-10",
        author: "张三",
        category: "前端开发",
        views: "987",
        content: `
            <img src="../img/技术博客/ReactHooks最佳实践.png" alt="React Hooks最佳实践" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. 使用useState的正确姿势</h3>
            <p>React Hooks已经成为React开发的标准方式，useState是最常用的Hook之一。</p>
            <pre><code>// 正确使用
const [count, setCount] = useState(0);

// 更新状态
setCount(prevCount => prevCount + 1);</code></pre>
            
            <h3>2. 使用useEffect管理副作用</h3>
            <p>useEffect用于处理组件的副作用，如数据获取、订阅等。</p>
            <pre><code>useEffect(() => {
    // 数据获取
    fetchData();
    
    // 清理函数
    return () => {
        // 清理资源
    };
}, [dependency]);</code></pre>
            
            <h3>3. 自定义Hook复用逻辑</h3>
            <p>自定义Hook可以帮助你复用组件逻辑。</p>
            <pre><code>function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setData(data);
                setLoading(false);
            });
    }, [url]);
    
    return { data, loading };
}</code></pre>
        `
    },
    3: {
        title: "现代CSS布局技术",
        date: "2024-05-05",
        author: "张三",
        category: "前端开发",
        views: "1567",
        content: `
            <img src="../img/技术博客/现代css布局技术.png" alt="现代CSS布局技术" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. CSS Grid布局</h3>
            <p>CSS Grid是一种二维布局系统，可以同时处理行和列的布局。</p>
            <pre><code>.container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    grid-gap: 20px;
}</code></pre>
            
            <h3>2. Flexbox布局</h3>
            <p>Flexbox是一种一维布局系统，适合处理行或列的布局。</p>
            <pre><code>.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}</code></pre>
            
            <h3>3. 响应式设计</h3>
            <p>结合媒体查询，创建响应式布局。</p>
            <pre><code>@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}</code></pre>
        `
    },
    4: {
        title: "Node.js微服务架构",
        date: "2024-04-28",
        author: "李四",
        category: "后端开发",
        views: "876",
        content: `
            <img src="../img/技术博客/Node.js.png" alt="Node.js微服务架构" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. 什么是微服务</h3>
            <p>微服务架构是一种将应用程序拆分为小型、独立服务的架构风格。</p>
            
            <h3>2. 使用Node.js构建微服务</h3>
            <p>Node.js的轻量级和高性能特性使其成为构建微服务的理想选择。</p>
            
            <h3>3. 服务间通信</h3>
            <p>微服务之间可以通过REST API、gRPC或消息队列进行通信。</p>
        `
    },
    5: {
        title: "Git高级技巧",
        date: "2024-04-20",
        author: "王五",
        category: "开发工具",
        views: "1123",
        content: `
            <img src="../img/技术博客/Git高级技巧.png" alt="Git高级技巧" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. Git分支管理</h3>
            <p>有效的分支管理可以提高团队协作效率。</p>
            
            <h3>2. Git rebate和merge</h3>
            <p>了解rebate和merge的区别，选择合适的代码合并方式。</p>
            
            <h3>3. Git钩子</h3>
            <p>使用Git钩子自动化开发工作流。</p>
        `
    },
    6: {
        title: "Docker容器化部署",
        date: "2024-04-15",
        author: "赵六",
        category: "DevOps",
        views: "765",
        content: `
            <img src="../img/技术博客/Docker容器化部署.png" alt="Docker容器化部署" style="width: 100%; height: auto; margin-bottom: 40px;">
            
            <h3>1. Docker基本概念</h3>
            <p>了解Docker镜像、容器和仓库的基本概念。</p>
            
            <h3>2. Dockerfile编写</h3>
            <p>学习如何编写Dockerfile来构建自定义镜像。</p>
            
            <h3>3. Docker Compose</h3>
            <p>使用Docker Compose管理多容器应用。</p>
        `
    }
};

// 解析URL参数
function getUrlParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 加载博客文章
function loadBlogPost() {
    const postId = getUrlParam('id');
    const post = blogPosts[postId];
    
    if (!post) {
        // 显示错误信息
        document.querySelector('.blog-post-header').innerHTML = '<h2>文章不存在</h2>';
        document.querySelector('.blog-post-content').innerHTML = '<p>抱歉，您请求的博客文章不存在或已被删除。</p>';
        return;
    }
    
    // 更新页面标题
    document.title = `${post.title} - 程序员的小店`;
    
    // 更新文章内容
    document.querySelector('.blog-post-header h2').textContent = post.title;
    document.querySelector('.blog-post-meta').innerHTML = `
        <span>发布日期：${post.date}</span>
        <span>作者：${post.author}</span>
        <span>分类：${post.category}</span>
        <span>阅读量：${post.views}</span>
    `;
    document.querySelector('.blog-post-content').innerHTML = post.content;
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', loadBlogPost);