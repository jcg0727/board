package com.test.board.service;

import com.test.board.entity.Board;
import com.test.board.repository.BoardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;

@Service
public class BoardServiceImpl implements BoardService {

    @Autowired
    BoardRepository boardRepository;

    @Override
    public List<Board> getBoardList() {
        return boardRepository.findAll();
    }

    @Override
    public void insertBoard(Board board) {
        board.setUserId("admin");
        board.setCreateDt(LocalDateTime.now());
        boardRepository.save(board);
    }

    @Override
    public void updateBoard(Board board) {
        Board updateBoard = boardRepository.findById(board.getId())
                .orElseThrow(() -> new RuntimeException("Board not found"));

        updateBoard.setTitle(board.getTitle());
        updateBoard.setContent(board.getContent());

        boardRepository.save(updateBoard);
    }

    @Override
    public void deleteBoard(List<String> idList) {
        List<Integer> intIds = idList.stream().map(Integer::parseInt).toList();
        boardRepository.deleteAllById(intIds);
    }

    @Override
    public HashMap<String, Object> getBoardInfo(int id) {
        Optional<Board> optionalBoard = boardRepository.findById(id);
        HashMap<String, Object> result = new HashMap<>();

        if (optionalBoard.isPresent()) {
            Board board = optionalBoard.get();
            result.put("title", board.getTitle());
            result.put("content", board.getContent());
        }

        return result;
    }

}
