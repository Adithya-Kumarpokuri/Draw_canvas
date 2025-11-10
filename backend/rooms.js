export const rooms = {};

export function addUserToRoom(roomId, socketId) {
  if (!rooms[roomId]) {
    rooms[roomId] = { users: new Set(), strokes: [] };
  }
  rooms[roomId].users.add(socketId);
}

export function removeUserFromRoom(roomId, socketId) {
  if (rooms[roomId]) {
    rooms[roomId].users.delete(socketId);
    if (rooms[roomId].users.size === 0) delete rooms[roomId];
  }
}

export function getRoomState(roomId) {
  return rooms[roomId]?.strokes || [];
}

export function addStroke(roomId, stroke) {
  if (rooms[roomId]) {
    rooms[roomId].strokes.push(stroke);
  }
}

export function undoLastStroke(roomId) {
  if (rooms[roomId]?.strokes.length > 0) {
    rooms[roomId].strokes.pop();
  }
}
