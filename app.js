// 初始化显示第一个图表
document.addEventListener('DOMContentLoaded', function() {
    showChart(1);
});

function showChart(chartNumber) {
    const chartDiv = document.getElementById('chart');
    
    switch(chartNumber) {
        case 1:
            // 练习1: 线型与颜色设置
            const data1 = [
                {
                    x: [3, 8, 13, 17, 25, 31],
                    y: [6.8007, 6.8060, 6.7835, 6.7700, 6.7511, 6.7265],
                    mode: 'lines',
                    name: '2017年7月',
                    line: {
                        color: 'green',
                        dash: 'dashdot',
                        width: 1
                    }
                },
                {
                    x: [3, 8, 13, 17, 25, 31],
                    y: [6.8640, 6.8881, 6.8662, 6.8827, 6.8737, 6.8841],
                    mode: 'lines',
                    name: '2019年7月',
                    line: {
                        color: 'rgb(204, 51, 102)',
                        dash: 'dash',
                        width: 3
                    }
                }
            ];
            
            const layout1 = {
                title: '美元/人民币汇率走势',
                xaxis: {
                    title: '日期（7月）'
                },
                yaxis: {
                    title: '汇率',
                    range: [6.72, 6.89]
                },
                showlegend: true,
                plot_bgcolor: 'white',
                paper_bgcolor: 'white',
                grid: {
                    color: 'gray',
                    alpha: 0.3
                }
            };
            
            Plotly.newPlot(chartDiv, data1, layout1);
            break;
            
        case 2:
            // 练习2: 填充区域和数据标记
            const data2 = [
                {
                    x: ['第1季度', '第2季度', '第3季度', '第4季度'],
                    y: [2144, 4617, 7674, 4409],
                    mode: 'lines+markers',
                    name: '产品A',
                    line: {
                        width: 2
                    },
                    marker: {
                        symbol: 'circle',
                        size: 8
                    }
                },
                {
                    x: ['第1季度', '第2季度', '第3季度', '第4季度'],
                    y: [153, 1214, 2414, 680],
                    mode: 'lines+markers',
                    name: '产品C',
                    line: {
                        width: 2
                    },
                    marker: {
                        symbol: 'circle',
                        size: 8
                    }
                },
                {
                    x: ['第1季度', '第2季度', '第3季度', '第4季度'],
                    y: [2144, 4617, 7674, 4409],
                    mode: 'none',
                    fill: 'tonexty',
                    fillcolor: 'rgba(173, 219, 230, 0.3)',
                    name: 'A/C 销售差'
                }
            ];
            
            const layout2 = {
                title: '产品销售额走势与区域填充',
                xaxis: {
                    title: '季度'
                },
                yaxis: {
                    title: '销售额（万元）'
                },
                showlegend: true,
                plot_bgcolor: 'white',
                paper_bgcolor: 'white',
                grid: {
                    color: 'gray',
                    alpha: 0.3
                }
            };
            
            Plotly.newPlot(chartDiv, data2, layout2);
            break;
            
        case 3:
            // 练习3: 使用颜色映射表
            // 生成随机数据
            const x3 = [];
            const y3 = [];
            const colors3 = [];
            
            for (let i = 0; i < 50; i++) {
                x3.push(Math.random());
                y3.push(Math.random());
                colors3.push(Math.random());
            }
            
            const data3 = [{
                x: x3,
                y: y3,
                mode: 'markers',
                marker: {
                    size: 12,
                    color: colors3,
                    colorscale: 'Blues',
                    showscale: true
                }
            }];
            
            const layout3 = {
                title: "使用 'Blues' 颜色映射表的散点图",
                xaxis: {
                    title: 'x 值'
                },
                yaxis: {
                    title: 'y 值'
                },
                plot_bgcolor: 'white',
                paper_bgcolor: 'white',
                grid: {
                    color: 'gray',
                    alpha: 0.3
                }
            };
            
            Plotly.newPlot(chartDiv, data3, layout3);
            break;
            
        case 4:
            // 练习4: 字体设置与数据标记属性
            const x4 = Array.from({length: 16}, (_, i) => i + 4);
            const y_max = [32, 33, 34, 34, 33, 32, 31, 30, 29, 30, 29, 26, 23, 21, 25, 31];
            const y_min = [19, 19, 20, 22, 22, 22, 21, 20, 22, 16, 18, 18, 17, 15, 16, 16];
            
            const data4 = [
                {
                    x: x4,
                    y: y_max,
                    mode: 'lines+markers',
                    name: '最高温度',
                    line: {
                        width: 2
                    },
                    marker: {
                        symbol: 'triangle-up',
                        size: 10,
                        color: 'red',
                        line: {
                            color: 'red',
                            width: 1
                        }
                    }
                },
                {
                    x: x4,
                    y: y_min,
                    mode: 'lines+markers',
                    name: '最低温度',
                    line: {
                        width: 2
                    },
                    marker: {
                        symbol: 'circle',
                        size: 10
                    }
                }
            ];
            
            const annotations4 = [
                {
                    x: 6,
                    y: 34,
                    xref: 'x',
                    yref: 'y',
                    text: '最大气温',
                    showarrow: true,
                    arrowhead: 1,
                    ax: 20,
                    ay: -30,
                    font: {
                        size: 12
                    }
                }
            ];
            
            // 添加数据标签
            for (let i = 0; i < x4.length; i++) {
                annotations4.push({
                    x: x4[i],
                    y: y_max[i] + 0.7,
                    xref: 'x',
                    yref: 'y',
                    text: y_max[i].toString(),
                    showarrow: false,
                    font: {
                        size: 10
                    }
                });
                
                annotations4.push({
                    x: x4[i],
                    y: y_min[i] + 0.7,
                    xref: 'x',
                    yref: 'y',
                    text: y_min[i].toString(),
                    showarrow: false,
                    font: {
                        size: 10
                    }
                });
            }
            
            const layout4 = {
                title: '未来15天最高气温和最低气温的走势',
                xaxis: {
                    title: '日期'
                },
                yaxis: {
                    title: '温度(°C)',
                    range: [15, 35],
                    tickvals: Array.from({length: 9}, (_, i) => 15 + i * 2.5)
                },
                showlegend: true,
                plot_bgcolor: 'white',
                paper_bgcolor: 'white',
                grid: {
                    color: 'gray',
                    alpha: 0.3
                },
                annotations: annotations4
            };
            
            Plotly.newPlot(chartDiv, data4, layout4);
            break;
            
        case 5:
            // 练习5: 切换主题风格
            const x5 = Array.from({length: 100}, (_, i) => -4 + i * 8 / 99);
            const y5 = x5.map(x => x * x);
            
            const data5 = [{
                x: x5,
                y: y5,
                mode: 'lines',
                line: {
                    width: 2
                }
            }];
            
            const layout5 = {
                title: '使用ggplot主题风格的折线图',
                xaxis: {
                    title: 'x'
                },
                yaxis: {
                    title: 'x²'
                },
                plot_bgcolor: 'rgba(239, 239, 239, 0.8)',
                paper_bgcolor: 'rgba(239, 239, 239, 0.8)',
                grid: {
                    color: 'gray',
                    alpha: 0.3
                }
            };
            
            Plotly.newPlot(chartDiv, data5, layout5);
            break;
    }
}