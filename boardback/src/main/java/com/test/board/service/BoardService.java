package com.test.board.service;

import com.test.board.entity.Board;

import java.util.HashMap;
import java.util.List;

public interface BoardService {

    List<Board> getBoardList();

    void insertBoard(Board board);

    void updateBoard(Board board);

    void deleteBoard(List<String> idList);

    HashMap<String, Object> getBoardInfo(int id);
}
