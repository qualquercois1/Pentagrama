var canvas = document.getElementById('canvas')
var container = canvas.getContext("2d")

screen_width = 1280;
screen_height = 600;

canvas.width = screen_width;
canvas.height = screen_height;
radius = 80;

point = {
    tamanho : 20,
};

function verticeAccountX (position, angle, radius) {
    radian = angle * (Math.PI / 180);
    return position + (radius * (Math.cos(radian)));
}

function verticeAccountY (position, angle, radius) {
    radian = angle * (Math.PI / 180);
    return position + (radius * (Math.sin(radian)));
}

function drawPoint(positionX, positionY) {
    container.fillStyle = "#fd0000ff";
    container.fillRect(positionX - point.tamanho/2, positionY - point.tamanho/2, point.tamanho, point.tamanho);
}

function drawLine(v1x, v1y, v2x, v2y, color) {
    container.strokeStyle = color;
    container.lineWidth = 2;
    container.beginPath();
    container.moveTo(v1x, v1y);
    container.lineTo(v2x, v2y);
    container.stroke();
}

function makeHexagon(centerX, centerY, radius, color) {

    //gera pontos do hexagono
    //utilizando Vx = Cx + (r * cos(O)) e Vy = Cy + (r * sin(O))
    vertice_x = verticeAccountX(centerX, 0, radius);
    vertice_y = verticeAccountY(centerY, 0, radius);
    vertices = [{x:vertice_x, y:vertice_y}];
    for(i=1; i<=6; i++) {
        //drawPoint(vertice_x, vertice_y)
        antigo_vertice_x = vertice_x;
        antigo_vertice_y = vertice_y;
        vertice_x = verticeAccountX(centerX, i*60, radius);
        vertice_y = verticeAccountY(centerY, i*60, radius);
        drawLine(antigo_vertice_x, antigo_vertice_y, vertice_x, vertice_y, color);
        var newVertice = { x: vertice_x, y: vertice_y };
        vertices.push(newVertice);
    }

    return vertices;
}

function lerp(start, end, value) {
    var t = value/10.0;
    return start + (end - start) * t;
}

function meter(forca, agilidade, inteligencia, vitalidade, sobrevivencia, magia) {
    var vertices_internal = null;
    var vertices_external = null;

    var attributes = [forca, agilidade, inteligencia, vitalidade, sobrevivencia, magia];
    var attributeNames = ["FOR", "AGI", "INT", "VIT", "SOB", "MAG"];

    for(j=1; j<=3; j++) {
        tempVertices = makeHexagon(screen_width/2, screen_height/2, radius*j, "#ff7300c9");
        if(j == 1) {
            vertices_internal = tempVertices;
        } else if (j == 3) {
            vertices_external = tempVertices;
        }
    }

    for(j=0; j<6; j++) {
        initial_point_x = vertices_internal[j].x;
        initial_point_y = vertices_internal[j].y;
        end_point_x = vertices_external[j].x;
        end_point_y = vertices_external[j].y;

        var textX = end_point_x;
        var textY = end_point_y;
        var nameLabel = attributeNames[j]; 
        var valueLabel = attributes[j];

        container.fillStyle = "#ffffffff"; 
        container.font = "20px Inter";

        if (j === 0 || j === 1 || j === 5) {
            container.textAlign = "left";
            textX += 20; 
        } else {
            container.textAlign = "right";
            textX -= 20;
        }

        var gap = 4;
        var y_name = textY - (gap / 2); 
        var y_value = textY + (gap / 2);

        container.textBaseline = "bottom"; 
        container.fillText(nameLabel, textX, y_name);
                
        container.textBaseline = "top"; 
        container.fillText(valueLabel, textX, y_value);
    }

    var attributeVertices = [];

    for (var j = 0; j < 6; j++) {
        var startX = vertices_internal[j].x;
        var startY = vertices_internal[j].y;
        
        var endX = vertices_external[j].x;
        var endY = vertices_external[j].y;
        
        var attrValue = attributes[j];
        
        var pointX = lerp(startX, endX, attrValue);
        var pointY = lerp(startY, endY, attrValue);
        
        attributeVertices.push({ x: pointX, y: pointY });
    }

    container.beginPath();
    container.moveTo(attributeVertices[0].x, attributeVertices[0].y);
            
    for (var j = 1; j < 6; j++) {
        container.lineTo(attributeVertices[j].x, attributeVertices[j].y);
    }
    container.lineTo(attributeVertices[0].x, attributeVertices[0].y); 

    container.strokeStyle = "#bbff00ff";
    container.lineWidth = 3;
    container.stroke();

    container.fillStyle = "rgba(200, 255, 0, 0.58)";
    container.fill();
}



meter(2, 7, 3, 4, 4, 6);
