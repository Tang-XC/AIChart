<template>
    <div class="task-page p-6">
        <div class="mb-6">
            <h1 class="text-2xl font-bold text-gray-800">任务管理</h1>
            <p class="text-gray-600 mt-2">管理和跟踪您的任务进度</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- 任务统计卡片 -->
            <div class="card bg-white shadow-md">
                <div class="card-body">
                    <h2 class="card-title text-blue-600">待办任务</h2>
                    <p class="text-3xl font-bold">12</p>
                </div>
            </div>
            
            <div class="card bg-white shadow-md">
                <div class="card-body">
                    <h2 class="card-title text-green-600">已完成</h2>
                    <p class="text-3xl font-bold">8</p>
                </div>
            </div>
            
            <div class="card bg-white shadow-md">
                <div class="card-body">
                    <h2 class="card-title text-orange-600">进行中</h2>
                    <p class="text-3xl font-bold">5</p>
                </div>
            </div>
        </div>
        
        <!-- 任务列表 -->
        <div class="mt-8">
            <div class="card bg-white shadow-md">
                <div class="card-body">
                    <h2 class="card-title mb-4">任务列表</h2>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-4 border rounded-lg">
                            <div class="flex items-center space-x-3">
                                <input type="checkbox" class="checkbox" />
                                <span class="font-medium">完成项目文档</span>
                            </div>
                            <span class="badge badge-primary">高优先级</span>
                        </div>
                        
                        <div class="flex items-center justify-between p-4 border rounded-lg">
                            <div class="flex items-center space-x-3">
                                <input type="checkbox" class="checkbox" checked />
                                <span class="font-medium line-through text-gray-500">代码审查</span>
                            </div>
                            <span class="badge badge-success">已完成</span>
                        </div>
                        
                        <div class="flex items-center justify-between p-4 border rounded-lg">
                            <div class="flex items-center space-x-3">
                                <input type="checkbox" class="checkbox" />
                                <span class="font-medium">用户界面优化</span>
                            </div>
                            <span class="badge badge-warning">进行中</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// 任务页面逻辑
</script>
